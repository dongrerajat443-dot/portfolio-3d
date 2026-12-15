(function () {
  "use strict";

  const PROJECTS = [
    {
      id: "niva-store",
      title: "Niva Store",
      tag: "E-COMMERCE",
      category: "Websites",
      url: "projects/niva-store/index.html",
      description:
        "A responsive storefront with product search, filters, a saved cart, and sample checkout.",
      tone: "pink",
      accent: "#3E8E7E",
      soft: "#E4EEEA",
    },
    {
      id: "admin-dashboard",
      title: "Admin Dashboard",
      tag: "CSS3",
      category: "Design",
      url: "https://rajat-portfolio-lyart.vercel.app/html/admindashboard.html",
      tone: "blue",
      accent: "#3E8E7E",
      soft: "#E4EEEA",
    },
    {
      id: "bank-website",
      title: "Bank Website",
      tag: "WEBSITE",
      category: "Websites",
      url: "https://rajat-portfolio-lyart.vercel.app/html/bankwebsite.html",
      tone: "green",
      accent: "#123B36",
      soft: "#A9CDB8",
    },
    {
      id: "user-dashboard",
      title: "User Dashboard",
      tag: "JAVASCRIPT",
      category: "JavaScript",
      url: "https://rajat-portfolio-lyart.vercel.app/html/dashboard.html",
      tone: "peach",
      accent: "#A9CDB8",
      soft: "#E4EEEA",
    },
    {
      id: "dom-events",
      title: "DOM Events",
      tag: "JAVASCRIPT",
      category: "JavaScript",
      url: "https://rajat-portfolio-lyart.vercel.app/html/DomEvents.html",
      tone: "yellow",
      accent: "#3E8E7E",
      soft: "#E4EEEA",
    },
    {
      id: "news-website",
      title: "News Website",
      tag: "WEBSITE",
      category: "Websites",
      url: "https://rajat-portfolio-lyart.vercel.app/html/news.html",
      tone: "pink",
      accent: "#123B36",
      soft: "#A9CDB8",
    },
    {
      id: "raksha-bandhan",
      title: "Raksha Bandhan",
      tag: "DESIGN",
      category: "Design",
      url: "https://rajat-portfolio-lyart.vercel.app/html/rakshabandhan.html",
      tone: "lilac",
      accent: "#A9CDB8",
      soft: "#E4EEEA",
    },
    {
      id: "responsive-website",
      title: "Responsive Website",
      tag: "WEBSITE",
      category: "Websites",
      url: "https://rajat-portfolio-lyart.vercel.app/html/responsivewebpage.html",
      tone: "mint",
      accent: "#3E8E7E",
      soft: "#E4EEEA",
    },
    {
      id: "css-transform",
      title: "CSS Transform",
      tag: "DESIGN",
      category: "Design",
      url: "https://rajat-portfolio-lyart.vercel.app/html/transform.html",
      tone: "slate",
      accent: "#123B36",
      soft: "#A9CDB8",
    },
  ];

  const grid = document.getElementById("projects-grid");
  const count = document.getElementById("project-count");
  const toast = document.getElementById("toast");
  const themeToggle = document.getElementById("theme-toggle");
  const themeColor = document.querySelector('meta[name="theme-color"]');
  let activeFilter = "All";
  let ambientScene = null;
  let heroScene = null;

  let savedTheme = "dark";
  try {
    const storedTheme = window.localStorage.getItem("rajat-portfolio-theme");
    if (storedTheme === "dark" || storedTheme === "light")
      savedTheme = storedTheme;
  } catch (error) {
    // Storage can be unavailable in private browsing or local-file contexts.
  }

  function applyTheme(theme, persist) {
    const nextTheme = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", nextTheme);
    const label =
      nextTheme === "dark" ? "Switch to light mode" : "Switch to dark mode";
    themeToggle.setAttribute("aria-label", label);
    themeToggle.setAttribute("title", label);
    themeColor.setAttribute(
      "content",
      nextTheme === "dark" ? "#123B36" : "#E4EEEA",
    );
    if (ambientScene) ambientScene.setTheme(nextTheme);
    if (heroScene) heroScene.setTheme(nextTheme);
    if (persist) {
      try {
        window.localStorage.setItem("rajat-portfolio-theme", nextTheme);
      } catch (error) {
        /* Keep the current session theme. */
      }
    }
  }

  applyTheme(savedTheme, false);
  themeToggle.addEventListener("click", function () {
    applyTheme(
      document.documentElement.dataset.theme === "dark" ? "light" : "dark",
      true,
    );
  });
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const hasGSAP = typeof window.gsap !== "undefined";
  const hasScrollTrigger =
    hasGSAP && typeof window.ScrollTrigger !== "undefined";

  if (hasScrollTrigger) gsap.registerPlugin(ScrollTrigger);

  let lenis = null;
  if (typeof window.Lenis === "function") {
    lenis = new Lenis({ autoRaf: false, anchors: false });
    if (hasScrollTrigger) lenis.on("scroll", ScrollTrigger.update);
  }

  function projectMarkup(project) {
    const description = project.description
      ? '<p class="project-description">' + project.description + "</p>"
      : "";
    return (
      '<article class="project-card" data-project="' +
      project.id +
      '">' +
      '<a class="project-visual" data-tone="' +
      project.tone +
      '" href="' +
      project.url +
      '" target="_blank" rel="noopener noreferrer" aria-label="Open ' +
      project.title +
      ' live demo">' +
      '<div class="browser-frame" style="--screen-accent:' +
      project.accent +
      ";--screen-soft:" +
      project.soft +
      '">' +
      '<div class="browser-top"><i></i><i></i><i></i><span class="browser-address"></span></div>' +
      '<div class="browser-screen"><div class="screen-side"><span class="screen-line short"></span><span class="screen-title"></span><span class="screen-line"></span><span class="screen-line tiny"></span><span class="screen-button"></span></div><div class="screen-art"><span>RD—01</span></div></div>' +
      "</div>" +
      "</a>" +
      '<div class="project-meta"><div><span class="project-category">' +
      project.tag +
      " · " +
      project.category +
      "</span><h3>" +
      project.title +
      "</h3>" +
      description +
      '</div><a class="project-open" href="' +
      project.url +
      '" target="_blank" rel="noopener noreferrer" aria-label="View ' +
      project.title +
      ' live demo">↗</a></div>' +
      "</article>"
    );
  }

  let projectTween = null;
  function animateProjectCards(immediate) {
    if (!hasGSAP || prefersReducedMotion) return;
    if (projectTween) {
      if (projectTween.scrollTrigger) projectTween.scrollTrigger.kill();
      projectTween.kill();
      projectTween = null;
    }

    const cards = grid.querySelectorAll(".project-card");
    if (!cards.length) return;
    gsap.set(cards, { autoAlpha: 0, y: 30, scale: 0.985 });

    const vars = {
      autoAlpha: 1,
      y: 0,
      scale: 1,
      duration: 0.72,
      stagger: 0.1,
      ease: "power3.out",
      clearProps: "opacity,visibility,transform",
    };

    if (immediate || !hasScrollTrigger) {
      gsap.to(cards, vars);
      return;
    }

    vars.scrollTrigger = { trigger: grid, start: "top 84%", once: true };
    projectTween = gsap.to(cards, vars);
  }

  function bindProjectHover() {
    if (
      !hasGSAP ||
      prefersReducedMotion ||
      !window.matchMedia("(pointer:fine)").matches
    )
      return;
    grid.querySelectorAll(".project-card").forEach(function (card, index) {
      const frame = card.querySelector(".browser-frame");
      const visual = card.querySelector(".project-visual");
      const restingRotation = index % 2 === 0 ? -3 : 3;

      visual.addEventListener("pointerenter", function () {
        gsap.to(frame, {
          rotationZ: 0,
          y: -7,
          scale: 1.025,
          duration: 0.42,
          ease: "power3.out",
          overwrite: "auto",
        });
        gsap.to(visual, {
          scale: 1.012,
          duration: 0.5,
          ease: "power2.out",
          overwrite: "auto",
        });
      });
      visual.addEventListener("pointermove", function (event) {
        const bounds = visual.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width - 0.5;
        const y = (event.clientY - bounds.top) / bounds.height - 0.5;
        gsap.to(frame, {
          rotationY: x * 7,
          rotationX: -y * 6,
          duration: 0.22,
          ease: "power2.out",
          overwrite: "auto",
        });
      });
      visual.addEventListener("pointerleave", function () {
        gsap.to(frame, {
          rotationX: 0,
          rotationY: 0,
          rotationZ: restingRotation,
          y: 0,
          scale: 1,
          duration: 0.55,
          ease: "elastic.out(1, 0.55)",
          overwrite: "auto",
        });
        gsap.to(visual, {
          scale: 1,
          duration: 0.35,
          ease: "power2.out",
          overwrite: "auto",
        });
      });
    });
  }

  function renderProjects(filter, animateImmediately) {
    activeFilter = filter;
    const projects =
      filter === "All"
        ? PROJECTS
        : PROJECTS.filter(function (project) {
            return project.category === filter;
          });
    grid.innerHTML = projects.map(projectMarkup).join("");
    count.textContent =
      String(projects.length).padStart(2, "0") +
      " PROJECT" +
      (projects.length === 1 ? "" : "S");
    animateProjectCards(Boolean(animateImmediately));
    bindProjectHover();
    if (hasScrollTrigger) ScrollTrigger.refresh();
  }

  renderProjects("All");

  document.querySelectorAll(".filter-button").forEach(function (button) {
    button.addEventListener("click", function () {
      document.querySelectorAll(".filter-button").forEach(function (item) {
        const isActive = item === button;
        item.classList.toggle("is-active", isActive);
        item.setAttribute("aria-pressed", String(isActive));
      });
      renderProjects(button.dataset.filter || "All", true);
    });
  });

  const menuToggle = document.getElementById("menu-toggle");
  const nav = document.getElementById("main-nav");
  function closeMenu() {
    nav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  }
  menuToggle.addEventListener("click", function () {
    const isOpen = nav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation",
    );
  });
  const routeLinks = Array.from(document.querySelectorAll('a[href^="#"]'));
  function navigateToSection(id, options) {
    const target = document.getElementById(id);
    if (!target) return false;
    const settings = options || {};
    if (settings.history !== false && window.location.hash !== "#" + id) {
      window.history.pushState({ section: id }, "", "#" + id);
    }
    closeMenu();
    const header = document.querySelector(".site-header");
    const offset = -(header ? header.offsetHeight : 0) + 2;
    if (lenis) {
      lenis.scrollTo(target, {
        offset: offset,
        duration: prefersReducedMotion ? 0 : 1.05,
        easing: function (value) {
          return Math.min(1, 1.001 - Math.pow(2, -10 * value));
        },
      });
    } else {
      const top = window.scrollY + target.getBoundingClientRect().top + offset;
      window.scrollTo({
        top: Math.max(0, top),
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    }
    return true;
  }
  routeLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      const id = link.getAttribute("href").slice(1);
      if (!document.getElementById(id)) return;
      event.preventDefault();
      navigateToSection(id);
    });
  });
  window.addEventListener("popstate", function () {
    const id = window.location.hash.slice(1);
    if (id && document.getElementById(id))
      navigateToSection(id, { history: false });
    else if (!id) {
      closeMenu();
      if (lenis)
        lenis.scrollTo(0, { duration: prefersReducedMotion ? 0 : 1.05 });
      else
        window.scrollTo({
          top: 0,
          behavior: prefersReducedMotion ? "auto" : "smooth",
        });
    }
  });
  window.addEventListener("resize", function () {
    if (window.innerWidth > 680) closeMenu();
  });

  const progress = document.getElementById("scroll-progress");
  const navLinks = Array.from(nav.querySelectorAll("a"));
  function updateScroll() {
    const scrollable =
      document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform =
      "scaleX(" + (scrollable > 0 ? window.scrollY / scrollable : 0) + ")";
  }
  window.addEventListener("scroll", updateScroll, { passive: true });
  updateScroll();

  if (hasScrollTrigger && !prefersReducedMotion) {
    document.querySelectorAll(".reveal").forEach(function (element) {
      element.classList.add("gsap-managed");
      gsap.fromTo(
        element,
        { autoAlpha: 0, y: 28 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.82,
          ease: "power3.out",
          clearProps: "transform,opacity,visibility",
          onComplete: function () {
            element.classList.add("is-visible");
            element.classList.remove("gsap-managed");
          },
          scrollTrigger: { trigger: element, start: "top 88%", once: true },
        },
      );
    });
  } else if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    document.querySelectorAll(".reveal").forEach(function (element) {
      revealObserver.observe(element);
    });
  } else {
    document.querySelectorAll(".reveal").forEach(function (element) {
      element.classList.add("is-visible");
    });
  }

  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          navLinks.forEach(function (link) {
            const isCurrent =
              link.getAttribute("href") === "#" + entry.target.id;
            link.classList.toggle("is-current", isCurrent);
            if (isCurrent) link.setAttribute("aria-current", "location");
            else link.removeAttribute("aria-current");
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );
    document.querySelectorAll("[data-section]").forEach(function (section) {
      sectionObserver.observe(section);
    });
  }

  const orbitalArt = document.getElementById("orbital-art");
  function initAmbientScene() {
    const canvas = document.getElementById("ambient-canvas");
    if (!window.THREE || !canvas) return null;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        alpha: true,
        antialias: true,
        powerPreference: "low-power",
      });
    } catch (error) {
      return null;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25));
    renderer.setClearColor(0x000000, 0);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 40);
    camera.position.z = 7.5;

    const objects = [];
    function makeWireMaterial(color, opacity) {
      const material = new THREE.MeshBasicMaterial({
        color: color,
        wireframe: true,
        transparent: true,
        opacity: opacity,
        depthWrite: false,
      });
      return material;
    }
    const redWire = makeWireMaterial(0x3e8e7e, 0.42);
    const brightWire = makeWireMaterial(0xe4eeea, 0.28);
    const deepWire = makeWireMaterial(0x123b36, 0.32);

    function addDrifter(geometry, material, x, y, scale, speed) {
      const group = new THREE.Group();
      const mesh = new THREE.Mesh(geometry, material);
      group.add(mesh);
      group.position.set(x, y, -1.8);
      group.scale.setScalar(scale);
      group.userData = {
        baseX: x,
        baseY: y,
        baseScale: scale,
        speed: speed,
        phase: Math.random() * Math.PI * 2,
      };
      scene.add(group);
      objects.push(group);
    }
    addDrifter(
      new THREE.TorusKnotGeometry(0.72, 0.009, 110, 8, 2, 3),
      redWire,
      -2.55,
      0.75,
      1.1,
      0.16,
    );
    addDrifter(
      new THREE.IcosahedronGeometry(0.72, 2),
      brightWire,
      2.45,
      -0.62,
      1.05,
      0.11,
    );
    addDrifter(
      new THREE.TorusGeometry(0.72, 0.012, 6, 90),
      deepWire,
      -2.6,
      -1.3,
      0.85,
      0.1,
    );
    addDrifter(
      new THREE.OctahedronGeometry(0.62, 1),
      redWire,
      2.7,
      1.15,
      0.82,
      0.13,
    );

    const particleCount = 100;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i += 1) {
      positions[i * 3] = (Math.random() - 0.5) * 10.5;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 6.5;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 4 - 1;
    }
    const pointGeometry = new THREE.BufferGeometry();
    pointGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3),
    );
    const pointMaterial = new THREE.PointsMaterial({
      color: 0x3e8e7e,
      size: 0.026,
      transparent: true,
      opacity: 0.5,
      depthWrite: false,
      sizeAttenuation: true,
    });
    scene.add(new THREE.Points(pointGeometry, pointMaterial));

    let pointerX = 0;
    let pointerY = 0;
    let easedX = 0;
    let easedY = 0;
    if (window.matchMedia("(pointer:fine)").matches && !prefersReducedMotion) {
      window.addEventListener(
        "pointermove",
        function (event) {
          pointerX = (event.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
          pointerY =
            (event.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
        },
        { passive: true },
      );
    }
    let theme = document.documentElement.dataset.theme || "dark";
    function setTheme(nextTheme) {
      theme = nextTheme;
      const dark = theme === "dark";
      redWire.color.setHex(dark ? 0xa9cdb8 : 0x3e8e7e);
      brightWire.color.setHex(dark ? 0xe4eeea : 0x123b36);
      deepWire.color.setHex(dark ? 0x3e8e7e : 0x123b36);
      pointMaterial.color.setHex(dark ? 0xa9cdb8 : 0x3e8e7e);
      canvas.style.opacity = prefersReducedMotion
        ? "0.12"
        : dark
          ? "0.25"
          : "0.19";
      if (prefersReducedMotion) renderer.render(scene, camera);
    }
    function resize() {
      const width = Math.max(1, window.innerWidth);
      const height = Math.max(1, window.innerHeight);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      objects.forEach(function (object, index) {
        const data = object.userData;
        if (width < 680) {
          const mobileX = [-0.68, 0.72, -0.58, 0.62][index];
          const mobileY = [1.72, -1.55, 0.18, 0.22][index];
          data.baseX = mobileX;
          data.baseY = mobileY;
          object.scale.setScalar(data.baseScale * 0.72);
        } else {
          data.baseX = [-2.55, 2.45, -2.6, 2.7][index];
          data.baseY = [0.75, -0.62, -1.3, 1.15][index];
          object.scale.setScalar(data.baseScale);
        }
        object.position.set(data.baseX, data.baseY, -1.8);
      });
      camera.updateProjectionMatrix();
      if (prefersReducedMotion) renderer.render(scene, camera);
    }
    window.addEventListener("resize", resize, { passive: true });
    resize();
    setTheme(theme);

    const renderAmbient = function (time) {
      if (prefersReducedMotion) return;
      easedX += (pointerX - easedX) * 0.025;
      easedY += (pointerY - easedY) * 0.025;
      const scroll =
        window.scrollY /
        Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      objects.forEach(function (object, index) {
        const data = object.userData;
        object.rotation.x =
          time * data.speed +
          easedY * 0.12 +
          scroll * (index % 2 ? 0.18 : -0.12);
        object.rotation.y = time * data.speed * 0.72 + easedX * 0.18;
        object.rotation.z = Math.sin(time * 0.28 + data.phase) * 0.13;
        object.position.x = data.baseX + easedX * (index % 2 ? 0.16 : -0.13);
        object.position.y =
          data.baseY +
          Math.sin(time * 0.42 + data.phase) * 0.11 -
          scroll * 0.16;
      });
      renderer.render(scene, camera);
    };
    renderAmbient.setTheme = setTheme;
    return renderAmbient;
  }

  ambientScene = initAmbientScene();
  function initThreeScene() {
    const canvas = document.getElementById("three-canvas");
    const visual = document.querySelector(".hero-visual");
    if (!window.THREE || !canvas || !visual) return null;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        alpha: true,
        antialias: true,
      });
    } catch (error) {
      return null;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 50);
    camera.position.set(0, 0, 5.1);
    const ambientLight = new THREE.AmbientLight(0xa9cdb8, 1.1);
    scene.add(ambientLight);

    const keyLight = new THREE.PointLight(0x3e8e7e, 2.8, 18);
    keyLight.position.set(3, 3, 4);
    scene.add(keyLight);
    const rimLight = new THREE.PointLight(0x123b36, 2, 15);
    rimLight.position.set(-3, -2, 2);
    scene.add(rimLight);

    const group = new THREE.Group();
    scene.add(group);
    const coreMaterial = new THREE.MeshStandardMaterial({
      color: 0x3e8e7e,
      emissive: 0x123b36,
      emissiveIntensity: 0.7,
      metalness: 0.34,
      roughness: 0.2,
    });
    const core = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.1, 4),
      coreMaterial,
    );
    group.add(core);

    const shellMaterial = new THREE.MeshBasicMaterial({
      color: 0xa9cdb8,
      wireframe: true,
      transparent: true,
      opacity: 0.24,
    });
    const shell = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.4, 1),
      shellMaterial,
    );
    group.add(shell);

    const ringMaterial = new THREE.MeshBasicMaterial({
      color: 0xa9cdb8,
      transparent: true,
      opacity: 0.78,
    });
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(1.66, 0.012, 8, 120),
      ringMaterial,
    );
    ring.rotation.set(0.8, 0.24, -0.35);
    group.add(ring);

    const fineRingMaterial = new THREE.MeshBasicMaterial({
      color: 0x3e8e7e,
      transparent: true,
      opacity: 0.7,
    });
    const fineRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.48, 0.008, 6, 120),
      fineRingMaterial,
    );
    fineRing.rotation.set(-0.55, 0.7, 0.24);
    group.add(fineRing);

    const satellite = new THREE.Mesh(
      new THREE.SphereGeometry(0.075, 18, 18),
      new THREE.MeshBasicMaterial({ color: 0xe4eeea }),
    );
    satellite.position.set(1.42, 0.88, 0.15);
    group.add(satellite);

    let pointerX = 0;
    let pointerY = 0;
    if (window.matchMedia("(pointer:fine)").matches && !prefersReducedMotion) {
      orbitalArt.addEventListener("pointermove", function (event) {
        const bounds = orbitalArt.getBoundingClientRect();
        pointerX = (event.clientX - bounds.left) / bounds.width - 0.5;
        pointerY = (event.clientY - bounds.top) / bounds.height - 0.5;
      });
      orbitalArt.addEventListener("pointerleave", function () {
        pointerX = pointerY = 0;
      });
    }

    function setTheme(nextTheme) {
      const dark = nextTheme === "dark";
      ambientLight.color.setHex(dark ? 0xa9cdb8 : 0xe4eeea);
      keyLight.color.setHex(0x3e8e7e);
      rimLight.color.setHex(dark ? 0x123b36 : 0xa9cdb8);
      coreMaterial.color.setHex(0x3e8e7e);
      coreMaterial.emissive.setHex(dark ? 0x123b36 : 0xa9cdb8);
      shellMaterial.color.setHex(dark ? 0xa9cdb8 : 0x123b36);
      ringMaterial.color.setHex(dark ? 0xa9cdb8 : 0x3e8e7e);
      fineRingMaterial.color.setHex(0x3e8e7e);
      satellite.material.color.setHex(dark ? 0xe4eeea : 0x123b36);
      if (prefersReducedMotion) renderer.render(scene, camera);
    }
    function resize() {
      const bounds = canvas.getBoundingClientRect();
      const width = Math.max(1, bounds.width);
      const height = Math.max(1, bounds.height);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      if (prefersReducedMotion) renderer.render(scene, camera);
    }
    window.addEventListener("resize", resize, { passive: true });
    visual.classList.add("has-three");
    resize();
    setTheme(document.documentElement.dataset.theme || "dark");

    const renderThree = function (time) {
      if (!prefersReducedMotion) {
        group.rotation.y = time * 0.16 + pointerX * 0.34;
        group.rotation.x = Math.sin(time * 0.28) * 0.12 + pointerY * 0.2;
        shell.rotation.y = -time * 0.11;
        ring.rotation.z = time * 0.12;
        fineRing.rotation.x = 0.55 + Math.sin(time * 0.2) * 0.08;
      }
      renderer.render(scene, camera);
    };
    renderThree.setTheme = setTheme;
    return renderThree;
  }

  const renderThree = initThreeScene();
  heroScene = renderThree;

  if (hasScrollTrigger && !prefersReducedMotion) {
    gsap.to(orbitalArt, {
      y: 42,
      rotation: 7,
      ease: "none",
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: 0.8,
      },
    });
    gsap.to(".about-monogram", {
      yPercent: -9,
      rotation: -3,
      ease: "none",
      scrollTrigger: {
        trigger: ".about-section",
        start: "top bottom",
        end: "bottom top",
        scrub: 0.9,
      },
    });
    gsap.fromTo(
      ".skills-board .skill-item div",
      { x: 24, autoAlpha: 0.35 },
      {
        x: 0,
        autoAlpha: 1,
        duration: 0.7,
        stagger: 0.09,
        ease: "power2.out",
        clearProps: "transform,opacity,visibility",
        scrollTrigger: {
          trigger: ".skills-board",
          start: "top 82%",
          once: true,
        },
      },
    );
    gsap.fromTo(
      ".journey-item div",
      { x: -20 },
      {
        x: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: ".journey-list",
          start: "top 82%",
          once: true,
        },
      },
    );
  }

  function animationFrame(time) {
    if (lenis) lenis.raf(time * 1000);
    if (ambientScene) ambientScene(time);
    if (renderThree) renderThree(time);
  }

  if (hasGSAP) {
    gsap.ticker.add(animationFrame);
    if (lenis) gsap.ticker.lagSmoothing(0);
  } else if (lenis || renderThree || ambientScene) {
    function fallbackFrame(time) {
      if (lenis) lenis.raf(time);
      if (ambientScene) ambientScene(time / 1000);
      if (renderThree) renderThree(time / 1000);
      window.requestAnimationFrame(fallbackFrame);
    }
    window.requestAnimationFrame(fallbackFrame);
  }

  if (hasScrollTrigger) {
    window.addEventListener(
      "load",
      function () {
        ScrollTrigger.refresh();
      },
      { once: true },
    );
  }

  let toastTimer;
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 2400);
  }

  document.querySelectorAll('a[href^="mailto:"]').forEach(function (link) {
    link.addEventListener("click", function () {
      showToast("Opening your email app…");
    });
  });

  // Preserve the current project filter if the visitor returns through browser history.
  window.addEventListener("pageshow", function (event) {
    if (event.persisted) renderProjects(activeFilter, true);
  });
})();
