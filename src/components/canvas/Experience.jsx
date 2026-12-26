import { useState, useCallback, useEffect, useRef, Suspense } from 'react';
import { useFrame, useThree } from '@react-three/fiber';

import InfiniteCorridorManager from './corridor/InfiniteCorridorManager';
import EntranceDoors from './entrance/EntranceDoors';
import EmptyCorridor from './entrance/EmptyCorridor';
import TeleportRoom from './corridor/TeleportRoom';
import RoomWarmup from './corridor/RoomWarmup';
import useInfiniteCamera from '../../hooks/useInfiniteCamera';
import SignSystem from './entrance/SignSystem';
import { useScene } from '../../context/SceneContext';

// Positioning:
// - Segment -1's SegmentDoors are at Z=15
// - Entrance doors at Z=22 (in front of segment doors)
// - Dharmit/Avatar at Z≈5.5
// - Camera starts at Z=28, ends at Z=8 (in front of avatar)
const ENTRANCE_DOORS_Z = 22;

/**
 * Experience Component
 * 
 * Flow:
 * 1. Preloader fades out -> user sees 3D entrance doors
 * 2. Click doors -> they open + camera flies through
 * 3. Behind doors: infinite corridor with Dharmit
 */
// Fires onSceneReady as soon as the entrance scene actually mounts & renders a frame
const EntranceReadySignal = ({ onReady }) => {
    const fired = useRef(false);
    const frames = useRef(0);
    useFrame(() => {
        if (fired.current) return;
        frames.current++;
        if (frames.current >= 2) {
            fired.current = true;
            onReady?.();
        }
    });
    return null;
};

const Experience = ({ isLoaded, onSceneReady, performanceTier }) => {
    // Use SceneContext for room state
    const { hasEntered, markEntered, enterRoom, isTeleporting, isInRoom, pendingDoorClick } = useScene();

    const { camera } = useThree();

    // Camera control - both scroll and parallax only work after entering
    // Disable during teleporting to prevent scroll interference
    const { setCameraOverride } = useInfiniteCamera({
        segmentLength: 80,
        scrollSpeed: 0.025,
        parallaxIntensity: 0.4,
        smoothing: 0.06,
        scrollEnabled: hasEntered && !isTeleporting && !isInRoom,
        parallaxEnabled: hasEntered && !isTeleporting && !isInRoom
    });

    // NOTE: Camera override is now managed directly by DoorSection.jsx
    // We removed the useEffect that was calling setCameraOverride here because
    // it conflicted with DoorSection's direct control and caused camera jumps.
    // The scrollEnabled/parallaxEnabled props already handle disabling scroll when in room.


    // Handle entrance complete
    const handleEntranceComplete = useCallback(() => {
        markEntered();
    }, [markEntered]);

    // Handle door enter from inside corridor
    const handleDoorEnter = useCallback((doorId) => {
        enterRoom(doorId);
        // console.log('Entering:', doorId);
    }, [enterRoom]);

    // Optimization: Low tier has simpler lighting
    const isLowTier = performanceTier === 'LOW';

    return (
        <>
            {/* === ENTRANCE SCENE (isolated Suspense so corridor/room loading can never blank the canvas) === */}
            <Suspense fallback={null}>
                {!hasEntered && (
                    <>
                        <EmptyCorridor camera={camera} />
                        <EntranceDoors
                            position={[0, 0, ENTRANCE_DOORS_Z]}
                            onComplete={handleEntranceComplete}
                        />
                        <SignSystem position={[0, 0, ENTRANCE_DOORS_Z]} />
                    </>
                )}
                <EntranceReadySignal onReady={onSceneReady} />
            </Suspense>

            {/* === ROOM WARM-UP (isolated Suspense, non-blocking off-screen shader compilation) === */}
            <Suspense fallback={null}>
                <RoomWarmup onWarmupComplete={onSceneReady} isLowTier={isLowTier} />
            </Suspense>

            {/* === INFINITE CORRIDOR (isolated Suspense so corridor textures load behind the entrance door) === */}
            <Suspense fallback={null}>
                <InfiniteCorridorManager
                    onDoorEnter={handleDoorEnter}
                    hideDoorsForSegments={hasEntered ? [] : [-1]} // Hide segment -1's doors until entered
                    clipSegmentNeg1={!hasEntered} // Clip segment -1 visualization until entered
                    setCameraOverride={setCameraOverride}
                />
            </Suspense>

            {/* === TELEPORT ROOM (renders room directly during teleportation) === */}
            <Suspense fallback={null}>
                <TeleportRoom />
            </Suspense>
        </>
    );
};

export default Experience;

