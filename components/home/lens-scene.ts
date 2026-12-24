import {
  ACESFilmicToneMapping, BoxGeometry, BufferAttribute, BufferGeometry, CanvasTexture, Color, CustomBlending, DoubleSide, Group,
  InstancedMesh, LatheGeometry, Mesh, MeshBasicMaterial, MeshStandardMaterial, Object3D, OneFactor, PerspectiveCamera, PlaneGeometry, PMREMGenerator,
  RepeatWrapping, RingGeometry, Scene, SphereGeometry, SrcAlphaFactor, SRGBColorSpace, Vector2, WebGLRenderer, ZeroFactor, type Material,
} from 'three';

const BLADES = 8;
const BLUE = '#35b6ec', VIOLET = '#7868ae';

export type LensState = { turn: number; tilt: number; dolly: number; iris: number; light: number; glass: number };

/** A lens built from turned profiles, lit by softboxes, with a working eight-blade iris. The page itself shows through the opening. */
export function createLens(canvas: HTMLCanvasElement, fontFamily: string) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  renderer.outputColorSpace = SRGBColorSpace;

  const scene = new Scene();
  const camera = new PerspectiveCamera(32, 1, .05, 80);
  const lens = new Group();
  scene.add(lens);

  // Studio: a dark room with softboxes, baked into the reflections.
  const studio = new Scene();
  const softbox = (w: number, h: number, x: number, y: number, z: number, power: number, tint = '#ffffff') => {
    const panel = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ color: new Color(tint).multiplyScalar(power), side: DoubleSide }));
    panel.position.set(x, y, z);
    panel.lookAt(0, 0, 0);
    studio.add(panel);
  };
  softbox(1.6, 9, -7, 1.5, 3, 11);
  softbox(.7, 8, 7.5, 0, 1.5, 9, '#c9d8ff');
  softbox(5, 1.1, 0, 7, 3.5, 8);
  softbox(1.7, 1.2, -2.6, 2.6, 8, 14);
  softbox(6, 3, 2, -8, 2, .7, BLUE);
  const generator = new PMREMGenerator(renderer);
  const environment = generator.fromScene(studio, .015);
  scene.environment = environment.texture;

  const turned = (profile: [number, number][], material: Material) => {
    const geometry = new LatheGeometry(profile.map(([r, z]) => new Vector2(r, z)), 144);
    geometry.rotateX(Math.PI / 2);
    const mesh = new Mesh(geometry, material);
    lens.add(mesh);
    return mesh;
  };
  const gloss = new MeshStandardMaterial({ color: '#0b0b0d', metalness: .75, roughness: .24, side: DoubleSide });
  const satin = new MeshStandardMaterial({ color: '#111114', metalness: .4, roughness: .55, side: DoubleSide });
  const rubber = new MeshStandardMaterial({ color: '#0d0d0f', metalness: .1, roughness: .72 });
  const accent = new MeshStandardMaterial({ color: BLUE, metalness: .35, roughness: .3, emissive: BLUE, emissiveIntensity: .22, side: DoubleSide });

  turned([[1.52, .42], [1.535, .47], [1.58, .5], [1.64, .485], [1.68, .42], [1.68, .1], [1.66, .06], [1.66, -.05]], gloss);
  turned([[1.655, -.05], [1.7, -.06], [1.7, -.15], [1.655, -.16]], accent);
  turned([[1.66, -.16], [1.66, -.3], [1.71, -.34], [1.71, -1.3], [1.66, -1.34], [1.66, -2.4], [1.5, -2.5], [.9, -2.5]], satin);
  turned([[1.3, .25], [1.285, .2], [1.2, .1], [1.2, .05], [1.13, -.05], [1.13, -.1], [1.07, -.3], [1.07, -.35], [1.02, -.5], [1.02, -.6]], satin);

  const ribs = new InstancedMesh(new BoxGeometry(.05, .075, .9), rubber, 104);
  const dummy = new Object3D();
  for (let index = 0; index < 104; index++) {
    const angle = (index / 104) * Math.PI * 2;
    dummy.position.set(Math.cos(angle) * 1.735, Math.sin(angle) * 1.735, -.82);
    dummy.rotation.z = angle;
    dummy.updateMatrix();
    ribs.setMatrixAt(index, dummy.matrix);
  }
  lens.add(ribs);

  // The name is engraved around the front ring, where a lens carries its maker's name.
  const plate = document.createElement('canvas');
  plate.width = 4096; plate.height = 124;
  const ink = plate.getContext('2d')!;
  ink.fillStyle = '#0a0a0c';
  ink.fillRect(0, 0, 4096, 124);
  ink.textAlign = 'center';
  ink.textBaseline = 'middle';
  ink.font = '800 68px ' + fontFamily;
  ink.letterSpacing = '13px';
  ink.fillStyle = '#ffd034';
  ink.fillText('TOCO STRONG MEDIA 868', 2048, 64);
  ink.fillStyle = '#f4f4f2';
  ink.font = '600 56px ' + fontFamily;
  for (const x of [0, 4096]) ink.fillText('TRINIDAD & TOBAGO', x, 64);
  const engraving = new CanvasTexture(plate);
  engraving.colorSpace = SRGBColorSpace;
  engraving.wrapS = RepeatWrapping;
  engraving.repeat.x = -1;
  engraving.anisotropy = 8;
  turned([[1.3, .25], [1.52, .42]], new MeshStandardMaterial({ map: engraving, emissiveMap: engraving, emissive: '#ffffff', emissiveIntensity: .3,
    metalness: .3, roughness: .42, side: DoubleSide }));

  // Coated glass: black except where it catches a softbox, in the blue and violet of real lens coatings.
  const glass = (radius: number, curve: number, edge: number, tint: string) => {
    const angle = Math.asin(radius / curve);
    const geometry = new SphereGeometry(curve, 72, 36, 0, Math.PI * 2, 0, angle);
    geometry.rotateX(Math.PI / 2);
    const material = new MeshStandardMaterial({ color: tint, metalness: 1, roughness: .04, transparent: true, opacity: .5, depthWrite: false,
      // Adds light without adding coverage, so the page stays visible through the glass.
      blending: CustomBlending, blendSrc: SrcAlphaFactor, blendDst: OneFactor, blendSrcAlpha: ZeroFactor, blendDstAlpha: OneFactor });
    const mesh = new Mesh(geometry, material);
    mesh.position.z = edge - curve * Math.cos(angle);
    lens.add(mesh);
    return material;
  };
  const coatings = [glass(1.28, 3.6, .2, '#6d8cff'), glass(1.1, 2.1, -.2, '#a884ff')];

  // Iris
  const blades = Array.from({ length: BLADES }, (_, index) => {
    const geometry = new BufferGeometry();
    geometry.setAttribute('position', new BufferAttribute(new Float32Array(18), 3));
    const tone = new Color(index < 2 || index > 5 ? VIOLET : BLUE).multiplyScalar(.62);
    const mesh = new Mesh(geometry, new MeshStandardMaterial({ color: tone, metalness: .62, roughness: .36, side: DoubleSide }));
    const edge = new Mesh(new BufferGeometry(), new MeshBasicMaterial({ color: '#000000', side: DoubleSide }));
    edge.geometry.setAttribute('position', new BufferAttribute(new Float32Array(18), 3));
    lens.add(mesh, edge);
    return { mesh, edge };
  });
  const quad = (target: BufferAttribute, a: number[], b: number[], c: number[], d: number[]) => {
    [a, b, c, a, c, d].forEach((point, index) => target.setXYZ(index, point[0], point[1], point[2]));
    target.needsUpdate = true;
  };
  function setIris(open: number) {
    const inner = Math.max(.0005, open * 1.06), spin = -.2 + (1 - open) * .95, outer = inner / Math.cos(Math.PI / BLADES);
    const corner = (index: number) => { const angle = spin + index * Math.PI * 2 / BLADES; return [outer * Math.cos(angle), outer * Math.sin(angle)]; };
    const along = (index: number) => { const angle = spin + (index + .5) * Math.PI * 2 / BLADES + Math.PI / 2; return [Math.cos(angle), Math.sin(angle)]; };
    blades.forEach(({ mesh, edge }, index) => {
      const from = corner(index), to = corner(index + 1), before = along(index - 1), after = along(index);
      // The blades never swing out past the barrel.
      const reach = Math.sqrt(1.6 ** 2 - inner ** 2) - inner * Math.tan(Math.PI / BLADES);
      const near = -.56, far = -.5;
      quad(mesh.geometry.getAttribute('position') as BufferAttribute, [...from, near], [...to, near],
        [to[0] + after[0] * reach, to[1] + after[1] * reach, far], [from[0] + before[0] * reach, from[1] + before[1] * reach, near - .06]);
      mesh.geometry.computeVertexNormals();
      mesh.geometry.computeBoundingSphere();
      const nx = -after[1] * .018, ny = after[0] * .018;
      quad(edge.geometry.getAttribute('position') as BufferAttribute, [from[0] - nx, from[1] - ny, near + .012], [from[0] + nx, from[1] + ny, near + .012],
        [to[0] + after[0] * reach + nx, to[1] + after[1] * reach + ny, far + .03], [to[0] + after[0] * reach - nx, to[1] + after[1] * reach - ny, far + .03]);
      edge.geometry.computeBoundingSphere();
    });
  }

  // Facing forward, this plate blacks out everything except the opening, so the page is visible only through the glass.
  const plateBack = new Mesh(new RingGeometry(1.015, 60, 96), new MeshBasicMaterial({ color: '#000000' }));
  plateBack.position.z = -.62;
  lens.add(plateBack);
  const night = new Color('#000000');

  const state: LensState = { turn: -1.32, tilt: .3, dolly: 0, iris: 0, light: -1.4, glass: 1 };
  let home = 7.6;

  function resize() {
    const width = canvas.clientWidth, height = canvas.clientHeight;
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    home = Math.max(7.6, (3.7 / (2 * Math.tan(Math.PI * 16 / 180))) / camera.aspect);
  }
  function render() {
    lens.rotation.set(state.tilt, state.turn, 0);
    scene.environmentRotation.set(0, state.light, 0);
    const facing = Math.abs(state.turn) < .001;
    scene.background = facing ? null : night;
    plateBack.visible = facing;
    camera.position.z = home * 1.12 + (.15 - home * 1.12) * state.dolly;
    coatings.forEach((material) => { material.opacity = .5 * state.glass; });
    setIris(state.iris);
    renderer.render(scene, camera);
  }
  function dispose() {
    for (const root of [scene, studio]) root.traverse((object) => {
      if (!(object instanceof Mesh)) return;
      object.geometry.dispose();
      (Array.isArray(object.material) ? object.material : [object.material]).forEach((material) => material.dispose());
    });
    ribs.dispose();
    engraving.dispose();
    environment.dispose();
    generator.dispose();
    renderer.dispose();
  }
  resize();
  return { state, render, resize, dispose };
}
