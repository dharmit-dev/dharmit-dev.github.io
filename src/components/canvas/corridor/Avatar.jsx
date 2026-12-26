import { useRef, useState, useEffect, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { isTouchDevice } from '../../../utils/deviceDetect';

const MALE_DEVELOPER_TEXTURE = '/textures/corridor/avatar_male/male-developer-transparent.png';

/**
 * Avatar Component - transparent hand-drawn male developer character.
 */
const Avatar = ({ position = [10, -20, 30] }) => {
    const meshRef = useRef();
    const glowRef = useRef();
    const groupRef = useRef();
    const [dimensions, setDimensions] = useState({ width: 1.2, height: 2.4 });
    const { camera } = useThree();
    const isTouch = useMemo(() => isTouchDevice(), []);

    const dodgeX = useRef(0);
    const targetDodgeX = useRef(0);
    const hoverProgress = useRef(0);
    const targetHoverProgress = useRef(0);
    const worldPosVec = useRef(new THREE.Vector3());

    const avatarTexture = useTexture(MALE_DEVELOPER_TEXTURE);

    const avatarMaterial = useMemo(() => new THREE.ShaderMaterial({
        uniforms: {
            uMap: { value: null },
            uHover: { value: 0 },
        },
        vertexShader: `
            varying vec2 vUv;
            void main() {
                vUv = uv;
                gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
        `,
        fragmentShader: `
            uniform sampler2D uMap;
            uniform float uHover;
            varying vec2 vUv;

            void main() {
                vec4 texel = texture2D(uMap, vUv);
                if (texel.a < 0.04) discard;

                float gray = dot(texel.rgb, vec3(0.299, 0.587, 0.114));
                vec3 grayscale = vec3(gray);
                vec3 color = mix(grayscale, texel.rgb, smoothstep(0.0, 1.0, uHover));

                gl_FragColor = vec4(color, texel.a);
            }
        `,
        transparent: true,
        side: THREE.DoubleSide,
        depthWrite: false,
    }), []);



    const glowMaterial = useMemo(() => new THREE.ShaderMaterial({
        uniforms: {
            uMap: { value: null },
            uHover: { value: 0 },
        },
        vertexShader: `
            varying vec2 vUv;
            void main() {
                vUv = uv;
                gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
        `,
        fragmentShader: `
            uniform sampler2D uMap;
            uniform float uHover;
            varying vec2 vUv;

            void main() {
                float alpha = texture2D(uMap, vUv).a;
                if (alpha < 0.04 || uHover <= 0.001) discard;
                vec3 glowColor = mix(vec3(0.25, 0.55, 1.0), vec3(0.58, 0.36, 1.0), 0.55);
                gl_FragColor = vec4(glowColor, alpha * uHover * 0.20);
            }
        `,
        transparent: true,
        side: THREE.DoubleSide,
        depthWrite: false,
        depthTest: true,
        blending: THREE.AdditiveBlending,
    }), []);

    useEffect(() => () => {
        avatarMaterial.dispose();
        glowMaterial.dispose();
    }, [avatarMaterial, glowMaterial]);

    useEffect(() => {
        avatarTexture.colorSpace = THREE.SRGBColorSpace;
        avatarMaterial.uniforms.uMap.value = avatarTexture;
        glowMaterial.uniforms.uMap.value = avatarTexture;

        if (avatarTexture.image) {
            const aspectRatio = avatarTexture.image.width / avatarTexture.image.height;
            const baseHeight = 2.3;
            setDimensions({
                width: baseHeight * aspectRatio,
                height: baseHeight,
            });
        }
    }, [avatarTexture, avatarMaterial, glowMaterial]);

    useFrame((state, delta) => {
        if (!groupRef.current) return;

        groupRef.current.getWorldPosition(worldPosVec.current);
        const distance = camera.position.z - worldPosVec.current.z;

        const DODGE_START = 3;
        const DODGE_PEAK = 0;
        const DODGE_END = -2;
        const DODGE_AMOUNT = -1.5;

        if (distance > DODGE_PEAK && distance < DODGE_START) {
            const t = (DODGE_START - distance) / (DODGE_START - DODGE_PEAK);
            targetDodgeX.current = DODGE_AMOUNT * easeOutQuad(t);
        } else if (distance <= DODGE_PEAK && distance > DODGE_END) {
            const t = (distance - DODGE_END) / (DODGE_PEAK - DODGE_END);
            targetDodgeX.current = DODGE_AMOUNT * easeOutQuad(t);
        } else {
            targetDodgeX.current = 0;
        }

        dodgeX.current = THREE.MathUtils.lerp(dodgeX.current, targetDodgeX.current, 0.08);
        hoverProgress.current = THREE.MathUtils.damp(hoverProgress.current, targetHoverProgress.current, 5.4, delta);

        const hoverEase = easeInOutCubic(hoverProgress.current);
        avatarMaterial.uniforms.uHover.value = hoverEase;
        glowMaterial.uniforms.uHover.value = hoverEase;

        groupRef.current.position.x = position[0] + dodgeX.current;
        groupRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 1.2) * 0.045 * hoverEase;
        const hoverScale = 1 + hoverEase * 0.03;
        groupRef.current.scale.set(hoverScale, hoverScale, 1);

        if (glowRef.current) {
            const glowScale = 1 + hoverEase * 0.055;
            glowRef.current.scale.set(glowScale, glowScale, 1);
        }
    });

    return (
        <group
            ref={groupRef}
            position={position}
            onPointerEnter={(e) => {
                if (isTouch) return;
                e.stopPropagation();
                targetHoverProgress.current = 1;
                document.body.style.cursor = 'pointer';
            }}
            onPointerLeave={(e) => {
                if (isTouch) return;
                e.stopPropagation();
                targetHoverProgress.current = 0;
                document.body.style.cursor = 'auto';
            }}
        >
            <mesh ref={glowRef} position={[0, 0, -0.03]} material={glowMaterial}>
                <planeGeometry args={[dimensions.width, dimensions.height]} />
            </mesh>
            <mesh ref={meshRef} material={avatarMaterial}>
                <planeGeometry args={[dimensions.width, dimensions.height]} />
            </mesh>
        </group>
    );
};

const easeOutQuad = (t) => t * (2 - t);
const easeInOutCubic = (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

export default Avatar;
