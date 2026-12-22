window.buildScene = function (sceneIdx, THREE, kit, scene, camera) {
  if (sceneIdx === 0) {
    kit.setupLighting(scene, "lab");
    scene.add(kit.createGround(0xe2e8f0, 80, true));
    const desk = kit.createPsychProp("office_desk");
    desk.position.set(0, 0, -1.0);
    scene.add(desk);
    const cup = kit.createPsychProp("coffee_cup");
    cup.position.set(0.6, 1.12, -0.8);
    scene.add(cup);
    const raka = kit.createCharacter({ bodyColor: 0x1e293b, accessory: "suit" });
    raka.position.set(0, 0, -2.0);
    scene.add(raka);
    camera.position.set(0, 2.5, 7.6);
    camera.lookAt(0, 1.5, -1);
    return { raka };
  }
  kit.setupLighting(scene, "dramatic");
  scene.add(kit.createGround(0x1f2937, 80, false));
  const brain = kit.createPsychProp("brain", { scale: 1.5 });
  brain.position.set(0, 2.1, -1.0);
  scene.add(brain);
  const bubble = kit.createPsychProp("speech_bubble");
  bubble.position.set(1.4, 2.9, 0.2);
  scene.add(bubble);
  const person = kit.createCharacter({ bodyColor: 0x3b82f6, accessory: "hoodie" });
  person.position.set(-1.3, 0, 1.2);
  scene.add(person);
  camera.position.set(0, 2.2, 8.2);
  camera.lookAt(0, 1.9, 0);
  return { brain, person };
};
window.updateScene = function (sceneIdx, t, duration, THREE, kit, scene, camera, sceneData, state) {
  if (sceneIdx === 0) {
    state.raka.animateIdle(t);
    return;
  }
  state.brain.rotation.y = t * 1.1;
  state.person.animateIdle(t);
};
