import { Suspense, useMemo, useRef, useState, useEffect } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { DRACOLoader } from "three/addons/loaders/DRACOLoader.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { clone } from "three/addons/utils/SkeletonUtils.js";
import * as THREE from "three";

const GLOBE_PATH = "/models/earth_globe-optimized.glb";
const globeLoader = new GLTFLoader().setDRACOLoader(
  new DRACOLoader().setDecoderPath("/draco/gltf/"),
);
const GLOBE_RADIUS = 0.675;

const GLOBE_ROTATION_X = 180;
const GLOBE_ROTATION_Y = 250;
const GLOBE_ROTATION_Z = -45;

type PartnerLocation = {
  name: string;
  flag: string;
  lat: number;
  lon: number;
  color: string;
  code: string;
};

const initialLocations: PartnerLocation[] = [
  { name: "India", flag: "🇮🇳", lat: -28.05, lon: -138.76, color: "#FF7A00", code: "India" },
  { name: "Vietnam", flag: "🇻🇳", lat: -34.42, lon: -177.49, color: "#FFD000", code: "Vietnam" },
  { name: "Indonesia", flag: "🇮🇩", lat: -21.96, lon: 170.08, color: "#FFD000", code: "Indonesia" },
  { name: "China", flag: "🇨🇳", lat: -50.92, lon: -149.77, color: "#FFD000", code: "China" },
  { name: "Malaysia", flag: "🇲🇾", lat: -23.97, lon: -173.1, color: "#FFD000", code: "Malaysia" },
  { name: "Singapore", flag: "🇸🇬", lat: -21.54, lon: -175.81, color: "#FFD000", code: "Singapore" },
  { name: "Germany", flag: "🇩🇪", lat: -33.43, lon: -68.35, color: "#FFD000", code: "Germany" },
  { name: "Finland", flag: "🇫🇮", lat: -47.13, lon: -68.69, color: "#FFD000", code: "Finland" },
];

function latLonToVector(lat: number, lon: number, radius: number) {
  const phi = THREE.MathUtils.degToRad(90 - lat);
  const theta = THREE.MathUtils.degToRad(lon + 180);

  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta),
  );
}

// Compute initial rotation facing India directly
function getIndiaTargetQuaternion(baseQuat: THREE.Quaternion) {
  const india = initialLocations.find((loc) => loc.name === "India")!;
  const markerPosition = latLonToVector(
    india.lat,
    india.lon,
    GLOBE_RADIUS * 1.025,
  ).normalize();

  const markerWorldDirection = markerPosition
    .clone()
    .applyQuaternion(baseQuat)
    .normalize();

  const targetRotation = new THREE.Quaternion().setFromUnitVectors(
    markerWorldDirection,
    new THREE.Vector3(0, 0, 1),
  );

  return targetRotation.multiply(baseQuat);
}

type GlobeModelProps = {
  selected: string | null;
  labelCountry: string | null;
  onSelectCountry: (name: string) => void;
  groupRef: React.RefObject<THREE.Group | null>;
  focusRequest: number;
};

function CountryLabel({ location }: { location: PartnerLocation }) {
  const [texture, setTexture] = useState<THREE.CanvasTexture | null>(null);

  useEffect(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 380;
    canvas.height = 128;

    const context = canvas.getContext("2d");
    if (!context) return;

    // Rounded background
    context.beginPath();
    context.roundRect(3, 3, 374, 122, 24);
    context.fillStyle = "#061A34";
    context.fill();

    // Country-colored border
    context.strokeStyle = location.color;
    context.lineWidth = 5;
    context.stroke();

    // Flag before country name
    context.font = '64px "Apple Color Emoji", "Segoe UI Emoji", sans-serif';
    context.textBaseline = "middle";
    context.fillText(location.flag, 28, 65);

    // Country name
    context.font = "bold 46px Arial, sans-serif";
    context.fillStyle = "#FFFFFF";
    context.fillText(location.name, 135, 67);

    const labelTexture = new THREE.CanvasTexture(canvas);
    labelTexture.colorSpace = THREE.SRGBColorSpace;
    labelTexture.needsUpdate = true;

    setTexture(labelTexture);

    return () => labelTexture.dispose();
  }, [location]);

  if (!texture) return null;

  return (
    <sprite
      position={[0, 0.13, 0]}
      scale={[0.36, 0.12, 1]}
      renderOrder={100}
      raycast={() => null}
    >
      <spriteMaterial
        map={texture}
        transparent
        depthTest={false}
        depthWrite={false}
        toneMapped={false}
      />
    </sprite>
  );
}

function GlobeModel({
  selected,
  labelCountry,
  onSelectCountry,
  groupRef,
  focusRequest,
}: GlobeModelProps) {
  const { scene } = useLoader(globeLoader, GLOBE_PATH);
  
  

  const baseQuaternion = useMemo(
    () =>
      new THREE.Quaternion().setFromEuler(
        new THREE.Euler(
          THREE.MathUtils.degToRad(GLOBE_ROTATION_X),
          THREE.MathUtils.degToRad(GLOBE_ROTATION_Y),
          THREE.MathUtils.degToRad(GLOBE_ROTATION_Z),
          "XYZ",
        ),
      ),
    [],
  );

  const indiaDefaultQuaternion = useMemo(
    () => getIndiaTargetQuaternion(baseQuaternion),
    [baseQuaternion],
  );
  const startQuaternion = useRef(indiaDefaultQuaternion.clone());

  const targetQuaternion = useRef(indiaDefaultQuaternion.clone());
  const focusProgress = useRef(1);
  const lastFocusRequest = useRef(focusRequest);

  const model = useMemo(() => {
    const globe = clone(scene);

    const bounds = new THREE.Box3().setFromObject(globe);
    const center = bounds.getCenter(new THREE.Vector3());
    const size = bounds.getSize(new THREE.Vector3());
    const maxDimension = Math.max(size.x, size.y, size.z);

    if (maxDimension > 0) {
      const scale = (GLOBE_RADIUS * 2) / maxDimension;
      globe.scale.setScalar(scale);
      globe.position.copy(center).multiplyScalar(-scale);
    }

    return globe;
  }, [scene]);

  useEffect(() => {
    model.traverse((object) => {
      if (!(object instanceof THREE.Mesh)) return;

      object.castShadow = true;
      object.receiveShadow = true;

      const materials = Array.isArray(object.material)
        ? object.material
        : [object.material];

      materials.forEach((material) => {
        material.side = THREE.FrontSide;
        material.needsUpdate = true;

        if (
          material instanceof THREE.MeshStandardMaterial ||
          material instanceof THREE.MeshPhysicalMaterial
        ) {
          material.roughness = Math.min(material.roughness, 0.85);
          material.envMapIntensity = 0.8;
        }
      });
    });
  }, [model]);

  // Set initial position to India on load
  useEffect(() => {
    if (groupRef.current) {
      groupRef.current.quaternion.copy(indiaDefaultQuaternion);
    }
  }, [indiaDefaultQuaternion, groupRef]);

  useFrame((_, delta) => {
    const group = groupRef.current;
    if (!group) return;

    if (lastFocusRequest.current !== focusRequest) {
      lastFocusRequest.current = focusRequest;

      const location = initialLocations.find(
        (item) => item.name === selected,
      );

      if (location) {
        const markerPosition = latLonToVector(
          location.lat,
          location.lon,
          GLOBE_RADIUS * 1.025,
        ).normalize();

        const markerWorldDirection = markerPosition
          .clone()
          .applyQuaternion(baseQuaternion)
          .normalize();

        const targetRotation = new THREE.Quaternion().setFromUnitVectors(
          markerWorldDirection,
          new THREE.Vector3(0, 0, 1),
        );

        startQuaternion.current.copy(group.quaternion);

targetQuaternion.current
  .copy(targetRotation)
  .multiply(baseQuaternion);

focusProgress.current = 0;
      }
    }

    const frameDelta = Math.min(delta, 0.05);

    // Smooth transition when a location card is clicked
    if (focusProgress.current < 1) {
      focusProgress.current = Math.min(
        1,
        focusProgress.current + frameDelta / 0.7,
      );

      const eased =
        focusProgress.current *
        focusProgress.current *
        (3 - 2 * focusProgress.current);

      group.quaternion.slerpQuaternions(
  startQuaternion.current,
  targetQuaternion.current,
  eased,
);
    }
    // Auto-rotation disabled so India stays focused
  });

  return (
    <group ref={groupRef} quaternion={indiaDefaultQuaternion}>
      <primitive object={model} />

      {initialLocations.map((location) => {
        // Fixed operator syntax
        const position = latLonToVector(
          location.lat,
          location.lon,
          GLOBE_RADIUS * 1.025,
        );

        const isSelected = selected === location.name;
        const showLabel = labelCountry === location.name;

        return (
          <group
            key={location.name}
            position={position}
            quaternion={new THREE.Quaternion().setFromUnitVectors(
              new THREE.Vector3(0, 0, 1),
              position.clone().normalize(),
            )}
          >
            {isSelected && (
              <>
                <mesh>
                  <circleGeometry args={[0.07, 32]} />
                  <meshBasicMaterial
                    color={location.color}
                    transparent
                    opacity={0.24}
                    depthWrite={false}
                    depthTest={false}
                    side={THREE.DoubleSide}
                  />
                </mesh>

                <mesh>
                  <circleGeometry args={[0.043, 32]} />
                  <meshBasicMaterial
                    color={location.color}
                    transparent
                    opacity={0.65}
                    depthWrite={false}
                    depthTest={false}
                    side={THREE.DoubleSide}
                  />
                </mesh>
              </>
            )}

            <mesh
              onClick={(event) => {
                event.stopPropagation();
                onSelectCountry(location.name);
              }}
            >
              <circleGeometry
                args={[isSelected ? 0.029 : 0.022, 32]}
              />
              <meshBasicMaterial
                color={location.color}
                toneMapped={false}
                depthTest={false}
                side={THREE.DoubleSide}
              />
            </mesh>

            {showLabel && <CountryLabel location={location} />}
          </group>
        );
      })}
    </group>
  );
}

function LoadingGlobe() {
  return (
    <mesh>
      <sphereGeometry args={[0.08, 16, 16]} />
      <meshBasicMaterial color="#F58220" wireframe />
    </mesh>
  );
}

type EarthSceneProps = {
  focusCountries?: string[];
};

export default function EarthScene({
  focusCountries = [],
}: EarthSceneProps) {
  // India selected and labeled by default on initial render
  const [selected, setSelected] = useState<string | null>("India");
  const [labelCountry, setLabelCountry] = useState<string | null>("India");
  const [focusRequest, setFocusRequest] = useState(0);
  const groupRef = useRef<THREE.Group>(null);
  const previousFocus = useRef("");

  function selectCountry(name: string) {
    setSelected(name);
    setLabelCountry(name);
    setFocusRequest((current) => current + 1);
  }

  useEffect(() => {
    if (!labelCountry) return;

    const timer = window.setTimeout(() => {
      setLabelCountry(null);
    }, 2800);

    return () => window.clearTimeout(timer);
  }, [labelCountry]);

  useEffect(() => {
    const code = focusCountries[0] ?? "";

    if (!code || code === previousFocus.current) return;

    previousFocus.current = code;

    const country = initialLocations.find(
      (location) => location.code === code,
    );

    if (country) {
      selectCountry(country.name);
    }
  }, [focusCountries]);

  return (
  <section className="mx-auto w-full">
    {/* 
      - Mobile: Fixed ~420px to 460px 
      - Tablet/Desktop (md/lg/xl): Expands up to 640px - 720px
    */}
    <div className="relative mx-auto h-[420px] w-[420px] max-w-full overflow-hidden sm:h-[460px] sm:w-[460px] md:h-[560px] md:w-[560px] lg:h-[650px] lg:w-[650px] xl:h-[720px] xl:w-[720px]">
      <Canvas
        fallback={<p className="text-center">Explore our regional and global operations below.</p>}
        camera={{ position: [0, 0, 2.7], fov: 42 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={1.7} />
        <directionalLight position={[4, 3, 5]} intensity={2.4} />
        <pointLight
          position={[-3, -2, -3]}
          color="#294F8F"
          intensity={3}
        />

        <Suspense fallback={<LoadingGlobe />}>
          <GlobeModel
            selected={selected}
            labelCountry={labelCountry}
            onSelectCountry={selectCountry}
            groupRef={groupRef}
            focusRequest={focusRequest}
          />
        </Suspense>

        <OrbitControls
          enablePan={false}
          enableRotate
          enableZoom={false} // Still prevents unwanted scroll zooming
          rotateSpeed={0.55}
          enableDamping
          dampingFactor={0.08}
        />
      </Canvas>
    </div>
  </section>
);
}
