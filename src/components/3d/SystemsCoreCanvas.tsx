import { Component, type ErrorInfo, type ReactNode, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { BlueprintFallback } from './BlueprintFallback';
import { DomainOrbitalRig } from './DomainOrbitalRig';

interface SystemsCoreCanvasProps {
  still: boolean;
  primaryHex: string;
  secondaryHex: string;
  onWebglStatus?: (available: boolean) => void;
}

class CanvasErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(_err: Error, _info: ErrorInfo) {
    // Gracefully show blueprint fallback when GPU/WebGL fails
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function detectWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

export default function SystemsCoreCanvas({
  still,
  primaryHex,
  secondaryHex,
  onWebglStatus,
}: SystemsCoreCanvasProps) {
  const [webglOk, setWebglOk] = useState<boolean | null>(null);

  useEffect(() => {
    const ok = detectWebGL();
    setWebglOk(ok);
    onWebglStatus?.(ok);
  }, [onWebglStatus]);

  if (webglOk === false) {
    return <BlueprintFallback primaryHex={primaryHex} />;
  }

  return (
    <CanvasErrorBoundary fallback={<BlueprintFallback primaryHex={primaryHex} />}>
      <div className="relative h-full w-full" data-cursor="DRAG">
        <Canvas
          dpr={[1, 2]}
          camera={{ position: [0, 0, 6.4], fov: 42 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
          }}
          eventPrefix="client"
          onCreated={({ gl }) => {
            gl.domElement.addEventListener('webglcontextlost', (e) => {
              e.preventDefault();
              setWebglOk(false);
              onWebglStatus?.(false);
            });
          }}
        >
          <DomainOrbitalRig
            still={still}
            primaryHex={primaryHex}
            secondaryHex={secondaryHex}
            mode="hero"
          />
        </Canvas>
      </div>
    </CanvasErrorBoundary>
  );
}
