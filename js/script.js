  // â”€â”€ CURSOR

  // â”€â”€ NAVBAR
  window.addEventListener('scroll',()=>{ document.getElementById('navbar').classList.toggle('scrolled',scrollY>60); });

  // â”€â”€ HAMBURGER
  const burger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');
  burger.addEventListener('click',()=>{ burger.classList.toggle('open'); navMenu.classList.toggle('open'); });
  function closeMenu(){ burger.classList.remove('open'); navMenu.classList.remove('open'); }

  // â”€â”€ FILTER BUTTONS
  document.querySelectorAll('.filter-btn').forEach(btn=>{
    btn.addEventListener('click',()=>{ document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active')); btn.classList.add('active'); });
  });

  // â”€â”€ COUNTERS
  function animCount(el) {
    const target=+el.dataset.target, dur=1600, s=performance.now();
    const suffix = target===98?'%':(target>100?'+':'');
    (function f(now){ const p=Math.min((now-s)/dur,1),e=1-Math.pow(1-p,3);
      el.textContent=Math.round(e*target)+(p>=1?suffix:''); if(p<1)requestAnimationFrame(f); })(s);
  }
  const cObs=new IntersectionObserver(en=>en.forEach(e=>{ if(e.isIntersecting){animCount(e.target);cObs.unobserve(e.target);} }),{threshold:.5});
  document.querySelectorAll('.stat-num-b').forEach(el=>cObs.observe(el));

  // â”€â”€ SCROLL REVEAL
  const rObs=new IntersectionObserver(en=>en.forEach((e,i)=>{ if(e.isIntersecting){setTimeout(()=>e.target.classList.add('visible'),i*70);rObs.unobserve(e.target);} }),{threshold:.1});
  document.querySelectorAll('.prop-card,.svc-card,.team-card,.stat-item,.why-point,.rev-card').forEach(el=>rObs.observe(el));

  // â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
  // THREE.JS â€” HERO BACKGROUND
  // Floating wireframe city architecture
  // â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
  (function(){
    const canvas=document.getElementById('bg-canvas');
    const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true});
    renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));
    renderer.setSize(innerWidth,innerHeight);

    const scene=new THREE.Scene();
    const camera=new THREE.PerspectiveCamera(55,innerWidth/innerHeight,.1,300);
    camera.position.set(0,8,55);

    // Subtle ambient
    scene.add(new THREE.AmbientLight(0xffffff,.04));
    const dLight=new THREE.DirectionalLight(0xffffff,.1); dLight.position.set(0,30,20); scene.add(dLight);
    const goldLight=new THREE.PointLight(0xc8a96e,.5,80); goldLight.position.set(0,10,10); scene.add(goldLight);

    // â”€â”€ Ground grid
    const gridHelper=new THREE.GridHelper(200,60,0x222222,0x181818);
    gridHelper.position.y=-14; scene.add(gridHelper);

    // â”€â”€ Wireframe buildings
    const buildings=[];
    const buildingData=[
      // [x, z, width, depth, height]
      [-30,-8, 5,5,28], [-22,-5, 4,6,18], [-16,-10, 6,4,35], [-8,-6, 5,5,22],
      [0,-12, 7,7,45], [8,-8, 4,4,16], [14,-5, 5,7,30], [22,-10, 6,5,20],
      [28,-7, 4,4,14], [-26,-18,4,4,12], [-18,-20,5,5,20], [-10,-22,4,6,16],
      [2,-18,6,4,24], [12,-20,4,4,18], [20,-18,5,5,22], [28,-22,4,4,10],
      [-32,-28,3,3,8], [-24,-30,4,4,14], [-14,-28,3,5,10], [-4,-30,5,3,18],
      [6,-28,3,3,12], [16,-30,4,4,16], [24,-28,5,3,10], [32,-30,3,3,7],
    ];

    buildingData.forEach(([x,z,w,d,h],i)=>{
      const geo=new THREE.BoxGeometry(w,h,d);
      const edges=new THREE.EdgesGeometry(geo);
      const op=0.04+Math.random()*0.07;
      const mat=new THREE.LineBasicMaterial({color:0xffffff,transparent:true,opacity:op});
      const mesh=new THREE.LineSegments(edges,mat);
      mesh.position.set(x,-14+h/2,z-20);
      mesh.userData={
        baseY:-14+h/2,
        floatAmp:Math.random()*.3+.05,
        floatSpeed:Math.random()*.004+.002,
        floatOff:Math.random()*Math.PI*2,
        rotSpeed:(Math.random()-.5)*.0003,
      };
      scene.add(mesh); buildings.push(mesh);
    });

    // â”€â”€ Large background icosahedron â€” very faint
    const icoGeo=new THREE.IcosahedronGeometry(30,1);
    const icoEdges=new THREE.EdgesGeometry(icoGeo);
    const icoMat=new THREE.LineBasicMaterial({color:0xffffff,transparent:true,opacity:.025});
    const ico=new THREE.LineSegments(icoEdges,icoMat);
    ico.position.set(0,10,-40); scene.add(ico);

    // â”€â”€ Floating particles (city lights)
    const pN=1500, pp=new Float32Array(pN*3);
    for(let i=0;i<pN;i++){
      pp[i*3]=(Math.random()-.5)*200;
      pp[i*3+1]=-14+Math.random()*60;
      pp[i*3+2]=(Math.random()-.5)*100-30;
    }
    const pGeo=new THREE.BufferGeometry(); pGeo.setAttribute('position',new THREE.BufferAttribute(pp,3));
    const pMat=new THREE.PointsMaterial({color:0xffffff,size:.12,transparent:true,opacity:.3,sizeAttenuation:true});
    scene.add(new THREE.Points(pGeo,pMat));

    // â”€â”€ Gold accent particles
    const gN=300, gp=new Float32Array(gN*3);
    for(let i=0;i<gN;i++){
      gp[i*3]=(Math.random()-.5)*80;
      gp[i*3+1]=-5+Math.random()*25;
      gp[i*3+2]=(Math.random()-.5)*50;
    }
    const gGeo=new THREE.BufferGeometry(); gGeo.setAttribute('position',new THREE.BufferAttribute(gp,3));
    scene.add(new THREE.Points(gGeo,new THREE.PointsMaterial({color:0xc8a96e,size:.2,transparent:true,opacity:.22,sizeAttenuation:true})));

    // â”€â”€ Horizontal scan line ring
    const scanGeo=new THREE.RingGeometry(55,55.15,128);
    const scanMat=new THREE.MeshBasicMaterial({color:0xc8a96e,transparent:true,opacity:.06,side:THREE.DoubleSide});
    const scan=new THREE.Mesh(scanGeo,scanMat);
    scan.rotation.x=-Math.PI/2; scan.position.y=-13; scene.add(scan);

    let mX=0,mY=0;
    document.addEventListener('mousemove',e=>{ mX=(e.clientX/innerWidth-.5)*2; mY=(e.clientY/innerHeight-.5)*2; });
    window.addEventListener('resize',()=>{ camera.aspect=innerWidth/innerHeight; camera.updateProjectionMatrix(); renderer.setSize(innerWidth,innerHeight); });

    let t=0;
    (function animate(){
      requestAnimationFrame(animate); t+=.008;

      buildings.forEach(b=>{
        b.position.y=b.userData.baseY+Math.sin(t*b.userData.floatSpeed*100+b.userData.floatOff)*b.userData.floatAmp;
        b.rotation.y+=b.userData.rotSpeed;
      });

      ico.rotation.y+=.0007; ico.rotation.x+=.0003;

      // Scan ring pulse
      scan.scale.x=1+.3*Math.sin(t*.8);
      scan.scale.z=1+.3*Math.sin(t*.8);
      scanMat.opacity=.04+.04*Math.sin(t*.8);

      goldLight.position.x=Math.sin(t*.3)*20;
      goldLight.position.z=Math.cos(t*.3)*20-10;

      camera.position.x+=(mX*4-camera.position.x)*.03;
      camera.position.y+=(8-mY*2-camera.position.y)*.03;
      camera.lookAt(0,0,-10);
      renderer.render(scene,camera);
    })();
  })();

  // â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
  // THREE.JS â€” WHY-US MINI SCENE
  // Architectural wireframe model
  // â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
  (function(){
    const canvas=document.getElementById('why-canvas');
    if(!canvas) return;
    const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true});
    renderer.setPixelRatio(Math.min(devicePixelRatio,2));
    renderer.setSize(600,600);

    const scene=new THREE.Scene();
    const camera=new THREE.PerspectiveCamera(50,1,.1,200);
    camera.position.set(12,18,28);
    camera.lookAt(0,4,0);

    scene.add(new THREE.AmbientLight(0xffffff,.05));
    const pL=new THREE.PointLight(0xc8a96e,2,60); pL.position.set(15,20,15); scene.add(pL);
    const pL2=new THREE.PointLight(0xffffff,1,40); pL2.position.set(-10,10,5); scene.add(pL2);

    // Ground plane grid
    const gGrid=new THREE.GridHelper(40,20,0x222222,0x1a1a1a);
    gGrid.position.y=0; scene.add(gGrid);

    function makeBuilding(x,z,w,d,h,op){
      const geo=new THREE.BoxGeometry(w,h,d);
      const edges=new THREE.EdgesGeometry(geo);
      const mat=new THREE.LineBasicMaterial({color:0xffffff,transparent:true,opacity:op||.12});
      const m=new THREE.LineSegments(edges,mat);
      m.position.set(x,h/2,z);
      return m;
    }

    // Main tall building
    const main=makeBuilding(0,0,5,5,20,.18);
    scene.add(main);

    // Surrounding buildings
    [[-7,-2,3,3,10,.1],[7,-2,3,4,14,.12],[0,-7,4,3,8,.09],
     [-4,4,2,2,6,.08],[4,4,3,2,12,.11],[-9,4,2,2,4,.07],[8,4,2,3,7,.09]].forEach(args=>scene.add(makeBuilding(...args)));

    // Gold accent ring on top of main building
    const rGeo=new THREE.RingGeometry(3,3.06,64);
    const rMat=new THREE.MeshBasicMaterial({color:0xc8a96e,transparent:true,opacity:.5,side:THREE.DoubleSide});
    const rMesh=new THREE.Mesh(rGeo,rMat);
    rMesh.rotation.x=-Math.PI/2; rMesh.position.y=20.1; scene.add(rMesh);

    // Floating lines / beams
    const beams=[];
    for(let i=0;i<8;i++){
      const pts=[new THREE.Vector3((Math.random()-.5)*16,0,(Math.random()-.5)*16),
                 new THREE.Vector3((Math.random()-.5)*16,20+Math.random()*5,(Math.random()-.5)*16)];
      const geo=new THREE.BufferGeometry().setFromPoints(pts);
      const mat=new THREE.LineBasicMaterial({color:0xc8a96e,transparent:true,opacity:.08+Math.random()*.08});
      const line=new THREE.Line(geo,mat);
      line.userData.phase=Math.random()*Math.PI*2;
      scene.add(line); beams.push(line);
    }

    // Particles
    const pN=400,pp=new Float32Array(pN*3);
    for(let i=0;i<pN;i++){pp[i*3]=(Math.random()-.5)*40;pp[i*3+1]=Math.random()*25;pp[i*3+2]=(Math.random()-.5)*40;}
    const pGeo=new THREE.BufferGeometry(); pGeo.setAttribute('position',new THREE.BufferAttribute(pp,3));
    scene.add(new THREE.Points(pGeo,new THREE.PointsMaterial({color:0xffffff,size:.08,transparent:true,opacity:.25})));

    let t=0;
    (function animate(){
      requestAnimationFrame(animate); t+=.01;
      main.rotation.y+=.004;

      // Ring pulse
      const rs=1+.15*Math.sin(t*1.2);
      rMesh.scale.set(rs,rs,rs); rMesh.position.y=20.1+Math.sin(t*1.5)*.3;
      rMat.opacity=.4+.2*Math.sin(t*1.2);

      beams.forEach(b=>{ b.material.opacity=.04+.06*(Math.sin(t+b.userData.phase)+1)/2; });

      pL.position.x=Math.cos(t*.4)*18; pL.position.z=Math.sin(t*.4)*18;

      // Camera orbit
      camera.position.x=12*Math.cos(t*.12);
      camera.position.z=28*Math.sin(t*.12)*0.3+24;
      camera.lookAt(0,6,0);
      renderer.render(scene,camera);
    })();
  })();

  // â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
  // THREE.JS â€” CTA BACKGROUND
  // â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•â•
  (function(){
    const canvas=document.getElementById('cta-canvas');
    if(!canvas) return;
    const rect=document.getElementById('cta').getBoundingClientRect();
    const W=innerWidth, H=Math.max(500,rect.height||500);
    const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true});
    renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));
    renderer.setSize(W,H);
    canvas.style.width='100%'; canvas.style.height='100%';

    const scene=new THREE.Scene(), camera=new THREE.PerspectiveCamera(60,W/H,.1,200);
    camera.position.set(0,0,30);

    // Floating geometric shapes
    const shapes=[];
    const geos=[
      new THREE.OctahedronGeometry(2,0),
      new THREE.TetrahedronGeometry(2,0),
      new THREE.BoxGeometry(2.5,2.5,2.5),
    ];
    for(let i=0;i<18;i++){
      const g=geos[i%3];
      const edges=new THREE.EdgesGeometry(g);
      const op=.06+Math.random()*.1;
      const mat=new THREE.LineBasicMaterial({color:i%4===0?0xc8a96e:0xffffff,transparent:true,opacity:op});
      const m=new THREE.LineSegments(edges,mat);
      m.position.set((Math.random()-.5)*50,(Math.random()-.5)*25,(Math.random()-.5)*20);
      const s=.4+Math.random()*.8; m.scale.setScalar(s);
      m.userData={rx:(Math.random()-.5)*.012,ry:(Math.random()-.5)*.012,rz:(Math.random()-.5)*.008};
      scene.add(m); shapes.push(m);
    }

    let t=0;
    (function animate(){
      requestAnimationFrame(animate); t+=.01;
      shapes.forEach(s=>{ s.rotation.x+=s.userData.rx; s.rotation.y+=s.userData.ry; s.rotation.z+=s.userData.rz; });
      renderer.render(scene,camera);
    })();
  })();
  
