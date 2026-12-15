# Niva Store — complete source code

Each section contains the exact contents of the file named in its heading.

## assets/videos/README.md

```text
# Product videos

Place product clips in this folder as `.mp4` or `.webm` files. Then set the matching product's `video` field in `../../js/data/products.js` to the path from the project root, such as `assets/videos/soft-knit.mp4`.

The product detail dialog will show a player with controls and the product photo as its poster frame. If `video` is `null`, the product photo is shown instead. Keep files compressed and web-ready so pages load quickly.

```

## css/base.css

```text
:root{--paper:#fff1e4;--white:#fffaf7;--ink:#4b343b;--muted:#876971;--line:#eed8d8;--rose:#cb7087;--rose-deep:#94465d;--rose-hover:#793346;--pink:#edbeca;--cream:#ffd6dc;--serif:"Playfair Display",Georgia,serif;--sans:"DM Sans","Segoe UI",sans-serif;font-family:var(--sans);color:var(--ink);background:var(--paper);font-synthesis:none;text-rendering:optimizeLegibility}*{box-sizing:border-box}html{scroll-behavior:smooth;scroll-padding-top:84px}body{margin:0;min-width:320px;font-size:14px;line-height:1.55}body.no-scroll{overflow:hidden}button,input,select{font:inherit}button,a,select{-webkit-tap-highlight-color:transparent}button{color:inherit}a{color:inherit;text-decoration:none}img{display:block;max-width:100%}h1,h2,h3,p{margin-top:0}.hidden{display:none!important}.section-wrap{width:min(1200px,calc(100% - 88px));margin-inline:auto}.eyebrow{margin:0 0 10px;color:var(--rose);font-size:10px;font-weight:700;letter-spacing:.17em;text-transform:uppercase}:focus-visible{outline:2px solid var(--pink);outline-offset:3px}::selection{color:white;background:var(--rose)}.button{min-height:46px;display:inline-flex;align-items:center;justify-content:center;gap:20px;padding:0 20px;border:1px solid transparent;border-radius:2px;cursor:pointer;font-size:11px;font-weight:600;transition:.18s}.button:hover{transform:translateY(-1px)}.button.dark{color:white;background:var(--rose-deep)}.button.dark:hover{background:var(--rose-hover)}.button.outline{border-color:#d9aab6;background:transparent}.button:disabled{opacity:.5;cursor:not-allowed}

```

## css/components/cart.css

```text
.backdrop{position:fixed;z-index:30;inset:0;background:rgba(113,50,69,.36);opacity:0;transition:opacity .22s}.backdrop.visible{opacity:1}.cart-panel{position:fixed;z-index:31;inset:0 0 0 auto;width:min(440px,100%);display:flex;flex-direction:column;padding:26px 27px 22px;background:var(--paper);box-shadow:-12px 0 40px #71324520;transform:translateX(102%);transition:transform .25s}.cart-panel.open{transform:translateX(0)}.cart-head{display:flex;justify-content:space-between;padding-bottom:17px;border-bottom:1px solid var(--line)}.cart-head .eyebrow{margin-bottom:3px}.cart-head h2{margin:0;font-family:var(--serif);font-size:24px;font-weight:500}.cart-head h2 small{color:var(--muted);font:11px var(--sans)}.close-button{align-self:start;width:32px;height:32px;border:0;background:transparent;cursor:pointer;font-size:24px}.cart-items{flex:1;overflow-y:auto}.cart-line{display:grid;grid-template-columns:74px 1fr auto;gap:13px;padding:16px 0;border-bottom:1px solid var(--line)}.cart-line img{width:74px;height:87px;object-fit:cover;background:var(--cream)}.cart-line-main{display:flex;flex-direction:column;align-items:start}.cart-line h3{margin:3px 0 2px;font-family:var(--serif);font-size:14px;font-weight:500}.cart-line small{color:var(--muted);font-size:9px}.quantity{display:flex;align-items:center;gap:11px;margin-top:auto;padding:4px 7px;border:1px solid var(--line)}.quantity button{width:17px;padding:0;border:0;background:transparent;cursor:pointer}.quantity span{min-width:9px;font-size:10px;text-align:center}.line-end{display:flex;flex-direction:column;align-items:end;justify-content:space-between;padding:4px 0}.line-price{font-size:10px;font-weight:600;white-space:nowrap}.remove{padding:3px 0;border:0;background:none;color:var(--muted);cursor:pointer;font-size:9px;text-decoration:underline}.cart-empty{display:grid;place-content:center;flex:1;text-align:center}.cart-empty b{color:var(--pink);font-size:26px}.cart-empty h3{margin:4px 0;font-family:var(--serif);font-size:20px;font-weight:500}.cart-empty p{margin:0 0 16px;color:var(--muted);font-size:10px}.cart-foot{padding-top:14px;border-top:1px solid var(--line)}.shipping-note{margin-bottom:12px;color:var(--rose);font-size:9px}.progress{height:3px;margin-top:6px;background:#edbeca}.progress span{height:100%;display:block;background:var(--rose)}.subtotal{display:flex;justify-content:space-between;margin:12px 0 3px;font-size:11px;font-weight:600}.shipping-caption{margin:0 0 12px;color:var(--muted);font-size:8px}.cart-foot .button{width:100%}

```

## css/components/navbar.css

```text
.announcement{min-height:31px;display:flex;align-items:center;justify-content:center;gap:5px;padding:4px;color:#fff1e4;background:var(--rose-deep);font-size:9px;letter-spacing:.03em}.announcement span{opacity:.75}.site-header{position:sticky;z-index:10;top:0;border-bottom:1px solid rgba(148,70,93,.14);background:rgba(255,241,228,.96);backdrop-filter:blur(12px)}.nav-wrap{width:min(1400px,calc(100% - 76px));min-height:73px;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;margin:auto}.logo{justify-self:start;font-family:var(--serif);font-size:32px;font-weight:700;letter-spacing:-.09em;line-height:1}.logo span,footer .logo span{color:var(--pink)}#main-nav{display:flex;gap:31px;align-items:center}#main-nav a{padding:7px 0;color:#694851;font-size:11px}#main-nav a:hover{color:var(--rose)}.nav-actions{display:flex;align-items:center;justify-self:end;gap:23px}.search{display:flex;align-items:center;gap:7px;color:#694851}.search span{font-size:22px;line-height:1}.search input{width:90px;padding:6px 0;border:0;outline:0;background:transparent;font-size:10px}.search:focus-within{border-bottom:1px solid var(--rose)}.bag-button{display:flex;align-items:center;gap:6px;padding:5px 0;border:0;background:none;cursor:pointer;font-size:16px}.bag-button span{font-size:10px}.bag-button b{min-width:17px;height:17px;display:grid;place-items:center;padding:0 4px;border-radius:50%;color:white;background:var(--pink);color:var(--ink);font-size:9px}.menu-toggle{display:none}footer{display:grid;grid-template-columns:1fr 1fr 1fr;align-items:center;padding:42px max(44px,calc((100vw - 1120px)/2)) 18px;color:#fff1e4;background:var(--rose-deep)}footer .logo{color:var(--paper)}footer p{justify-self:center;margin:0;font-family:var(--serif);font-size:16px;line-height:1.45}footer small{justify-self:end;color:#edbeca;font-size:9px}

```

## css/components/product-card.css

```text
.product-card{min-width:0}.product-image{position:relative;overflow:hidden;aspect-ratio:4/5;background:var(--cream)}.product-image img{width:100%;height:100%;object-fit:cover;transition:transform .45s}.product-card:hover .product-image img{transform:scale(1.035)}.badge{position:absolute;top:11px;left:11px;padding:5px 8px;background:rgba(255,241,228,.94);font-size:8px;font-weight:700;letter-spacing:.07em;text-transform:uppercase}.product-info{display:flex;justify-content:space-between;gap:8px;padding-top:11px}.product-info h3{margin:0 0 3px;font-family:var(--serif);font-size:15px;font-weight:500}.product-info p{margin:0;color:var(--muted);font-size:9px}.price{display:flex;gap:5px;align-items:baseline;white-space:nowrap;font-size:10px;font-weight:600}.old-price{color:#9f7982;font-size:9px;font-weight:400;text-decoration:line-through}.card-actions{display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-top:10px}.card-actions button{min-height:36px;padding:0 7px;border:1px solid var(--rose-deep);cursor:pointer;font-size:9px;font-weight:600}.card-quick{color:var(--rose);background:transparent}.card-add{color:white;background:var(--rose-deep)}.card-actions button:hover{filter:brightness(.92)}

```

## css/pages/home.css

```text
.hero{min-height:520px;display:grid;grid-template-columns:.86fr 1.14fr;gap:7%;align-items:center;padding:42px max(7vw,calc((100vw - 1180px)/2));background:#ffd6dc}.hero-copy h1{margin:0 0 15px;font-family:var(--serif);font-size:clamp(52px,6.3vw,78px);font-weight:500;letter-spacing:-.05em;line-height:1}.hero-copy h1 em{color:var(--rose)}.hero-copy>p:not(.eyebrow){max-width:290px;margin:0 0 23px;color:#765a63;font-size:11px;line-height:1.8}.hero-copy small{display:block;margin-top:39px;color:#765a63;font-size:9px}.hero-image{position:relative;height:410px;background:#edbeca}.hero-image img{width:100%;height:100%;object-fit:cover}.hero-image span{position:absolute;right:0;bottom:0;left:0;padding:13px;color:white;background:linear-gradient(transparent,#71324588);font-size:8px;letter-spacing:.12em}.intro{min-height:83px;display:flex;justify-content:center;align-items:center;gap:30px;border-bottom:1px solid var(--line)}.intro p{margin:0;font-family:var(--serif);font-size:17px}.intro em{color:var(--rose)}.intro i{color:var(--pink);font-style:normal;font-size:13px}.shop{padding-top:78px;padding-bottom:82px}.section-head{display:flex;align-items:end;justify-content:space-between;margin-bottom:28px}.section-head h2,.newsletter h2{margin:0;font-family:var(--serif);font-size:39px;font-weight:500;letter-spacing:-.03em}.section-head>p{margin:0 0 3px;color:var(--muted);font-size:9px;line-height:1.8;text-align:right}.toolbar{display:flex;justify-content:space-between;align-items:center;padding-bottom:12px;border-bottom:1px solid var(--line)}.filters{display:flex;gap:22px}.filter{position:relative;padding:7px 0;border:0;background:none;color:#876971;cursor:pointer;font-size:10px}.filter.active{color:var(--rose);font-weight:600}.filter.active:after{position:absolute;right:0;bottom:-13px;left:0;height:2px;background:var(--rose);content:""}.sort-label{display:flex;align-items:center;gap:5px;color:var(--muted);font-size:9px}.sort-label select{max-width:140px;border:0;background:transparent;font-size:9px}.result-count{min-height:14px;margin:13px 0 8px;color:#876971;font-size:9px}.product-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:34px 18px}.empty-state{padding:50px;text-align:center}.empty-state h3{font-family:var(--serif);font-size:22px;font-weight:500}.empty-state p{color:var(--muted);font-size:10px}.promise{display:grid;grid-template-columns:repeat(3,1fr);gap:30px;padding:35px max(8vw,calc((100vw - 980px)/2));background:#edbeca}.promise>div{position:relative;padding-left:39px}.promise b{position:absolute;left:0;color:var(--rose);font-size:16px}.promise p{margin:0;font-family:var(--serif);font-size:14px}.promise small{color:var(--muted);font-size:9px}.newsletter{padding:68px 20px;text-align:center}.newsletter h2{font-size:31px}.newsletter>p:not(.eyebrow){margin:7px 0 17px;color:var(--muted);font-size:10px}.newsletter form{width:min(420px,100%);display:flex;gap:7px;margin:auto}.newsletter input{flex:1;min-width:0;padding:0 12px;border:1px solid #e8bec7;background:white;font-size:10px}.newsletter form .button{min-height:42px;padding-inline:15px;font-size:10px}.newsletter>small{display:block;min-height:14px;margin-top:8px;color:var(--rose);font-size:9px}.product-dialog{width:min(820px,calc(100% - 24px));max-width:none;max-height:calc(100% - 24px);padding:0;overflow:auto;border:0;color:var(--ink);background:var(--paper);box-shadow:0 20px 75px #71324530}.product-dialog::backdrop{background:#71324580;backdrop-filter:blur(3px)}.dialog-close{position:absolute;z-index:1;top:12px;right:12px;width:36px;height:36px;border:0;border-radius:50%;background:rgba(255,241,228,.92);cursor:pointer;font-size:21px}.product-detail{display:grid;grid-template-columns:1fr 1fr;min-height:490px}.product-detail>img,.product-detail>video{width:100%;height:100%;min-height:490px;object-fit:cover;background:var(--cream)}.product-detail-copy{display:flex;flex-direction:column;justify-content:center;align-items:start;padding:42px}.product-detail-copy h2{margin:0 0 10px;font-family:var(--serif);font-size:30px;font-weight:500}.rating{margin-bottom:15px;color:var(--muted);font-size:9px}.rating span{color:#a8516a;letter-spacing:.1em}.detail-price{margin:0 0 15px;font-weight:600}.detail-description{margin:0 0 22px;color:#765a63;font-size:11px;line-height:1.8}.size-label{margin-bottom:7px;font-size:9px;font-weight:600}.sizes{display:flex;gap:6px;margin-bottom:20px}.sizes button{min-width:36px;min-height:32px;border:1px solid #e8bec7;background:transparent;cursor:pointer;font-size:9px}.sizes button.selected{border-color:var(--rose-deep);color:white;background:var(--rose-deep)}.product-detail-copy>.button{width:100%}.checkout-view{min-height:68vh;padding:46px 22px 75px}.checkout-shell{width:min(1040px,100%);margin:auto}.back-link{display:inline-block;margin-bottom:17px;color:var(--muted);font-size:10px}.checkout-title{margin:0 0 27px;font-family:var(--serif);font-size:38px;font-weight:500}.checkout-layout{display:grid;grid-template-columns:1.35fr .75fr;gap:55px;align-items:start}.checkout-form h2,.summary-card h2{margin:0 0 17px;font-family:var(--serif);font-size:18px;font-weight:500}.fields{display:grid;grid-template-columns:1fr 1fr;gap:11px}.field{display:grid;gap:4px}.field.full{grid-column:1/-1}.field label{font-size:9px;font-weight:600}.field input{min-height:39px;padding:0 10px;border:1px solid #e8bec7;background:white;font-size:10px}.delivery{margin:19px 0;border:0;padding:0}.delivery legend{margin-bottom:7px;font-size:10px;font-weight:600}.delivery label{display:flex;justify-content:space-between;padding:11px;border:1px solid var(--line);background:var(--white);font-size:9px}.delivery label+label{margin-top:6px}.delivery input{accent-color:var(--rose)}.demo-note{margin:14px 0;padding:12px;background:#ffd6dc;font-size:9px}.demo-note strong{display:block;margin-bottom:3px}.demo-note p{margin:0;color:var(--muted);line-height:1.6}.summary-card{padding:20px;border:1px solid var(--line);background:#fff1e4}.summary-list{display:grid;gap:11px;max-height:210px;overflow:auto;padding-bottom:13px;border-bottom:1px solid var(--line)}.summary-line{display:grid;grid-template-columns:47px 1fr auto;gap:9px;align-items:center}.summary-line img{width:47px;height:55px;object-fit:cover}.summary-line p{margin:0;font-family:var(--serif);font-size:10px}.summary-line small{color:var(--muted);font-family:var(--sans);font-size:8px}.summary-price{font-size:9px;font-weight:600}.summary-row{display:flex;justify-content:space-between;padding-top:10px;color:#765a63;font-size:9px}.summary-row.total{margin-top:10px;padding-top:12px;border-top:1px solid var(--line);color:var(--ink);font-size:11px;font-weight:700}.place-order{width:100%;margin-top:15px}.fine-print{margin:8px 0 0;color:var(--muted);font-size:8px;text-align:center}.order-success{width:min(580px,100%);margin:60px auto;text-align:center}.success-icon{width:53px;height:53px;display:grid;place-items:center;margin:0 auto 16px;border-radius:50%;color:white;background:var(--rose);font-size:22px}.order-success h1{font-family:var(--serif);font-size:36px;font-weight:500}.order-success p{color:var(--muted);font-size:10px}.order-number{margin:18px 0;padding:13px;background:#ffd6dc;font-size:10px}

```

## css/responsive.css

```text
@media(max-width:1000px){.hero{min-height:450px;padding-inline:6%}.hero-image{height:350px}.section-wrap{width:calc(100% - 60px)}.product-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:29px 15px}.checkout-layout{gap:30px}}@media(max-width:700px){html{scroll-padding-top:68px}.announcement{font-size:8px}.nav-wrap{width:calc(100% - 30px);min-height:63px;grid-template-columns:1fr auto 1fr}.menu-toggle{display:block;justify-self:start;padding:4px;border:0;background:none;font-size:18px}.logo{justify-self:center;font-size:29px}.nav-actions{gap:12px}.search{display:none}.bag-button{font-size:14px}.bag-button span{font-size:9px}#main-nav{position:absolute;top:100%;right:0;left:0;display:none;flex-direction:column;align-items:stretch;gap:0;padding:8px 21px 13px;border-block:1px solid var(--line);background:var(--paper)}#main-nav.open{display:flex}#main-nav a{padding:10px 0;border-bottom:1px solid #eed8d8}.hero{min-height:0;grid-template-columns:1fr;gap:22px;padding:36px 22px 26px}.hero-copy h1{font-size:clamp(48px,13vw,64px)}.hero-copy>p:not(.eyebrow){margin-bottom:16px}.hero-copy small{display:none}.hero-image{height:min(90vw,390px)}.intro{min-height:70px;gap:12px;padding-inline:10px}.intro p{font-size:13px}.section-wrap{width:calc(100% - 36px)}.shop{padding-top:48px;padding-bottom:54px}.section-head{margin-bottom:19px}.section-head h2{font-size:30px}.section-head>p{font-size:8px}.filters{gap:13px;overflow:auto;white-space:nowrap}.filter{font-size:9px}.sort-label{font-size:8px}.sort-label select{width:96px;font-size:8px}.product-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:23px 10px}.product-card:hover .quick-view{opacity:1;transform:none}.quick-view{right:6px;bottom:6px;left:6px;min-height:32px;font-size:8px;opacity:1;transform:none}.badge{top:7px;left:7px;padding:4px 5px;font-size:7px}.product-info{gap:4px;padding-top:8px}.product-info h3{font-size:12px}.product-info p{font-size:7px}.price{flex-direction:column;align-items:end;gap:0;font-size:8px}.old-price{font-size:7px}.promise{grid-template-columns:1fr;gap:16px;padding:24px 26px}.promise>div{padding-left:30px}.newsletter{padding:48px 18px}.newsletter h2{font-size:24px}.newsletter form{gap:5px}.newsletter form .button{gap:5px;padding-inline:10px;font-size:9px}footer{grid-template-columns:1fr auto;gap:13px;padding:31px 20px 16px}footer p{grid-column:1;grid-row:2;justify-self:start;font-size:13px}footer small{grid-column:1/-1;justify-self:start}.cart-panel{padding:20px 17px}.product-dialog{width:calc(100% - 16px);max-height:calc(100% - 16px)}.product-detail{grid-template-columns:1fr}.product-detail>img,.product-detail>video{height:min(80vw,330px);min-height:0}.product-detail-copy{padding:23px}.product-detail-copy h2{font-size:25px}.checkout-view{padding:30px 17px 54px}.checkout-title{font-size:31px}.checkout-layout{grid-template-columns:1fr;gap:25px}.summary-card{grid-row:1;padding:16px}.fields{gap:9px}}@media(prefers-reduced-motion:reduce){*,*::before,*::after{scroll-behavior:auto!important;transition-duration:.01ms!important}}

```

## index.html

```text
<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <meta name="theme-color" content="#f7f6f1" />
  <meta name="description" content="Thoughtful everyday essentials from Niva." />
  <title>Niva — good things, every day</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@500;600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="css/base.css" />
  <link rel="stylesheet" href="css/components/navbar.css" />
  <link rel="stylesheet" href="css/components/product-card.css" />
  <link rel="stylesheet" href="css/components/cart.css" />
  <link rel="stylesheet" href="css/pages/home.css" />
  <link rel="stylesheet" href="css/pages/checkout.css" />
  <link rel="stylesheet" href="css/responsive.css" />
</head>
<body>
  <div class="announcement">A little something for your everyday <span>· Free shipping over ₹2,500</span></div>
  <header class="site-header">
    <div class="nav-wrap">
      <button class="menu-toggle" id="menu-toggle" aria-label="Open menu" aria-expanded="false">☰</button>
      <a class="logo" href="#home" aria-label="Niva home">niva<span>.</span></a>
      <nav id="main-nav" aria-label="Main navigation">
        <a href="#shop" data-nav-category="All">Shop all</a><a href="#shop" data-nav-category="Clothing">Clothing</a><a href="#shop" data-nav-category="Accessories">Accessories</a><a href="#shop" data-nav-category="Home">Home</a>
      </nav>
      <div class="nav-actions"><label class="search"><span aria-hidden="true">⌕</span><input id="search" type="search" placeholder="Search" aria-label="Search products" /></label><button id="open-cart" class="bag-button" aria-label="Open shopping bag">♧ <span>Bag</span><b id="cart-count">0</b></button></div>
    </div>
  </header>

  <main>
    <div id="store-view">
      <section class="hero" id="home"><div class="hero-copy"><p class="eyebrow">A softer sort of everyday</p><h1>Good things.<br /><em>Good days.</em></h1><p>Thoughtfully made pieces for the moments that make up your day.</p><a class="button dark" href="#shop">Find your everyday <span>↗</span></a><small>✳ &nbsp; Made to be loved, and lived in.</small></div><div class="hero-image"><img src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&amp;fit=crop&amp;w=1500&amp;q=85" alt="A sunny edit of everyday wardrobe essentials" /><span>THE EVERYDAY EDIT &nbsp; · &nbsp; NO. 01</span></div></section>
      <section class="intro"><p>Less, but <em>better.</em></p><i>✳</i><p>Made for the life you <em>actually live.</em></p></section>
      <section id="shop" class="shop section-wrap"><div class="section-head"><div><p class="eyebrow">Thoughtful, useful, lovely</p><h2>The good things</h2></div><p>A small, considered collection<br />to make everyday a little better.</p></div>
        <div class="toolbar"><div class="filters" role="group" aria-label="Filter by category"><button class="filter active" data-category="All">Everything</button><button class="filter" data-category="Clothing">Clothing</button><button class="filter" data-category="Accessories">Accessories</button><button class="filter" data-category="Home">Home</button></div><label class="sort-label">Sort <select id="sort"><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="name">Name: A to Z</option></select></label></div>
        <p id="result-count" class="result-count" aria-live="polite"></p><div class="product-grid" id="product-grid"></div><div id="empty-state" class="empty-state hidden"><h3>Nothing here just yet.</h3><p>Try another search or category.</p><button class="button outline" id="reset-filters">See everything</button></div>
      </section>
      <section class="promise"><div><b>✳</b><p>Thoughtfully chosen</p><small>Good materials, good makers.</small></div><div><b>↗</b><p>Easy, always</p><small>Free shipping over ₹2,500.</small></div><div><b>♡</b><p>Here to help</p><small>Real people, happy to help.</small></div></section>
      <section class="newsletter"><p class="eyebrow">A note from Niva</p><h2>Good things in your inbox.</h2><p>New arrivals, little stories, and the occasional treat.</p><form id="newsletter-form"><input id="newsletter-email" type="email" placeholder="Your email address" aria-label="Your email address" required /><button class="button dark">Count me in ↗</button></form><small id="newsletter-message" aria-live="polite"></small></section>
    </div>
    <section id="checkout-view" class="checkout-view hidden"></section>
  </main>
  <footer><a class="logo" href="#home">niva<span>.</span></a><p>For all the little things<br />that make a day.</p><small>© 2026 Niva Studio · Made with care, in India.</small></footer>

  <div class="backdrop hidden" id="backdrop"></div>
  <aside class="cart-panel" id="cart-panel" role="dialog" aria-modal="true" aria-label="Shopping bag" aria-hidden="true" inert>
    <div class="cart-head"><div><p class="eyebrow">Your good things</p><h2>Your bag <small id="bag-count"></small></h2></div><button class="close-button" id="close-cart" aria-label="Close bag">×</button></div>
    <div class="cart-items" id="cart-items"></div><div class="cart-foot" id="cart-foot"></div>
  </aside>
  <dialog id="product-dialog" class="product-dialog"></dialog>
  <script defer src="js/data/products.js"></script>
  <script defer src="js/services/currency.js"></script>
  <script defer src="js/services/storage.js"></script>
  <script defer src="js/state/cart-store.js"></script>
  <script defer src="js/components/navbar.js"></script>
  <script defer src="js/components/product-grid.js"></script>
  <script defer src="js/components/cart-drawer.js"></script>
  <script defer src="js/components/product-modal.js"></script>
  <script defer src="js/pages/checkout.js"></script>
  <script defer src="js/app.js"></script>
</body>
</html>

```

## js/app.js

```text
window.Niva = window.Niva || {};
(() => {
  const store = document.querySelector("#store-view"), checkout = document.querySelector("#checkout-view");
  function showStore() { checkout.classList.add("hidden"); store.classList.remove("hidden"); window.scrollTo({ top: 0, behavior: "smooth" }); }
  function showCheckout() { store.classList.add("hidden"); checkout.classList.remove("hidden"); window.Niva.Checkout.render(checkout); window.scrollTo({ top: 0, behavior: "smooth" }); }
  window.Niva.Navbar.init({ search: window.Niva.Grid.setSearch, category: window.Niva.Grid.setCategory });
  window.Niva.Grid.render();
  document.addEventListener("niva:checkout", showCheckout);
  document.querySelector("#product-grid").addEventListener("click", (event) => {
    const addButton = event.target.closest("[data-card-add]");
    const detailsButton = event.target.closest("[data-open-product]");
    if (addButton) {
      const product = window.Niva.Data.find(addButton.dataset.cardAdd);
      if (product.sizes?.length) window.Niva.ProductModal.show(product.id);
      else { window.Niva.Cart.add(product.id); window.Niva.Drawer.open(); }
    } else if (detailsButton) window.Niva.ProductModal.show(detailsButton.dataset.openProduct);
  });
  checkout.addEventListener("click", (event) => { if (event.target.closest("[data-back]")) showStore(); });
  document.querySelectorAll('a[href="#home"], a[href="#shop"]').forEach((link) => link.addEventListener("click", () => {
    if (!checkout.classList.contains("hidden")) showStore();
  }));
})();

```

## js/components/cart-drawer.js

```text
window.Niva = window.Niva || {};
(() => {
  const panel = document.querySelector("#cart-panel"), backdrop = document.querySelector("#backdrop");
  let previouslyFocused = null;
  function open() {
    previouslyFocused = document.activeElement;
    panel.inert = false;
    panel.classList.add("open");
    panel.setAttribute("aria-hidden", "false");
    backdrop.classList.remove("hidden");
    requestAnimationFrame(() => backdrop.classList.add("visible"));
    document.body.classList.add("no-scroll");
    document.querySelector("#close-cart").focus();
  }
  function close() {
    panel.classList.remove("open");
    panel.setAttribute("aria-hidden", "true");
    panel.inert = true;
    backdrop.classList.remove("visible");
    document.body.classList.remove("no-scroll");
    window.setTimeout(() => { if (!panel.classList.contains("open")) backdrop.classList.add("hidden"); }, 230);
    if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus();
  }
  function render(lines) {
    const cart = window.Niva.Cart, money = window.Niva.Currency.money;
    document.querySelector("#cart-count").textContent = cart.count();
    document.querySelector("#bag-count").textContent = cart.count() ? `(${cart.count()})` : "";
    const list = document.querySelector("#cart-items"), foot = document.querySelector("#cart-foot");
    if (!lines.length) {
      list.innerHTML = `<div class="cart-empty"><b>✳</b><h3>Your bag has room to grow.</h3><p>Find a little something for your everyday.</p><button class="button outline" data-action="keep-shopping">See the good things</button></div>`;
      foot.innerHTML = "";
      return;
    }
    list.innerHTML = lines.map(({ key, qty, size, product }) => `<article class="cart-line"><img src="${product.image}" alt="${product.name}"><div class="cart-line-main"><h3>${product.name}</h3><small>${size ? `Size ${size}` : "One size"}</small><div class="quantity"><button data-change="-1" data-key="${key}" aria-label="Decrease quantity">−</button><span>${qty}</span><button data-change="1" data-key="${key}" aria-label="Increase quantity">+</button></div></div><div class="line-end"><span class="line-price">${money(product.price * qty)}</span><button class="remove" data-remove="${key}">Remove</button></div></article>`).join("");
    const amount = cart.subtotal(), remaining = Math.max(0, 2500 - amount), progress = Math.min(100, amount / 2500 * 100);
    foot.innerHTML = `<div class="shipping-note">${remaining ? `You're ${money(remaining)} away from free shipping.` : "Shipping is on us. Lovely."}<div class="progress"><span style="width:${progress}%"></span></div></div><div class="subtotal"><span>Subtotal</span><span>${money(amount)}</span></div><p class="shipping-caption">Shipping and taxes, if applicable, are shown at checkout.</p><button class="button dark" data-action="checkout">Continue to checkout ↗</button>`;
  }
  document.querySelector("#open-cart").addEventListener("click", open);
  document.querySelector("#close-cart").addEventListener("click", close);
  backdrop.addEventListener("click", close);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && panel.classList.contains("open")) close();
    if (event.key === "Tab" && panel.classList.contains("open")) {
      const focusable = [...panel.querySelectorAll("button:not(:disabled), a[href]")], first = focusable[0], last = focusable.at(-1);
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });
  document.querySelector("#cart-items").addEventListener("click", (event) => {
    const cart = window.Niva.Cart, quantity = event.target.closest("[data-change]"), remove = event.target.closest("[data-remove]");
    if (quantity) cart.change(quantity.dataset.key, Number(quantity.dataset.change));
    if (remove) cart.remove(remove.dataset.remove);
    if (event.target.closest('[data-action="keep-shopping"]')) close();
  });
  document.querySelector("#cart-foot").addEventListener("click", (event) => {
    if (event.target.closest('[data-action="checkout"]')) { close(); document.dispatchEvent(new Event("niva:checkout")); }
  });
  window.Niva.Cart.subscribe(render);
  window.Niva.Drawer = { open, close };
})();

```

## js/components/navbar.js

```text
window.Niva = window.Niva || {};
window.Niva.Navbar = {
  init({ search, category }) {
    const menuButton = document.querySelector("#menu-toggle");
    const nav = document.querySelector("#main-nav");
    menuButton.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    nav.addEventListener("click", (event) => {
      const link = event.target.closest("[data-nav-category]");
      if (!link) return;
      category(link.dataset.navCategory);
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open menu");
    });
    document.querySelector("#search").addEventListener("input", (event) => search(event.target.value));
    document.querySelector("#newsletter-form").addEventListener("submit", (event) => {
      event.preventDefault();
      document.querySelector("#newsletter-message").textContent = "Lovely. You're on the list!";
      event.currentTarget.reset();
    });
  }
};

```

## js/components/product-grid.js

```text
window.Niva = window.Niva || {};
(() => {
  const grid = document.querySelector("#product-grid");
  let category = "All", query = "", sort = "featured";
  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
  function render() {
    let list = window.Niva.Data.products.filter((item) => (category === "All" || item.category === category) && (`${item.name} ${item.category} ${item.description}`.toLowerCase().includes(query.trim().toLowerCase())));
    if (sort === "low") list.sort((a, b) => a.price - b.price);
    if (sort === "high") list.sort((a, b) => b.price - a.price);
    if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
    grid.innerHTML = list.map((item) => `<article class="product-card">
      <div class="product-image"><img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" loading="lazy"><span class="badge">${escapeHtml(item.badge)}</span></div>
      <div class="product-info"><div><h3>${escapeHtml(item.name)}</h3><p>${escapeHtml(item.category)} · ${item.rating} ★ (${item.reviews})</p></div><div class="price">${window.Niva.Currency.money(item.price)}${item.oldPrice ? `<span class="old-price">${window.Niva.Currency.money(item.oldPrice)}</span>` : ""}</div></div>
      <div class="card-actions"><button class="card-quick" data-open-product="${escapeHtml(item.id)}">Quick view</button><button class="card-add" data-card-add="${escapeHtml(item.id)}">Add to bag</button></div>
    </article>`).join("");
    document.querySelector("#result-count").textContent = `${list.length} ${list.length === 1 ? "lovely thing" : "lovely things"}`;
    grid.classList.toggle("hidden", list.length === 0);
    document.querySelector("#empty-state").classList.toggle("hidden", list.length > 0);
  }
  function setCategory(value) {
    category = value;
    document.querySelectorAll(".filter").forEach((button) => button.classList.toggle("active", button.dataset.category === value));
    render();
  }
  function setSearch(value) { query = value; render(); }
  document.querySelector(".filters").addEventListener("click", (event) => {
    const button = event.target.closest("[data-category]");
    if (button) setCategory(button.dataset.category);
  });
  document.querySelector("#sort").addEventListener("change", (event) => { sort = event.target.value; render(); });
  document.querySelector("#reset-filters").addEventListener("click", () => {
    document.querySelector("#search").value = "";
    setSearch("");
    setCategory("All");
  });
  window.Niva.Grid = { render, setCategory, setSearch };
})();

```

## js/components/product-modal.js

```text
window.Niva = window.Niva || {};
(() => {
  const dialog = document.querySelector("#product-dialog");
  let selectedSize = null;
  function show(id) {
    const item = window.Niva.Data.find(id);
    if (!item) return;
    selectedSize = item.sizes?.includes("M") ? "M" : item.sizes?.[0] || null;
    const videoMime = item.video?.toLowerCase().endsWith(".webm") ? "video/webm" : "video/mp4";
    const media = item.video
      ? `<video class="product-video" controls playsinline preload="metadata" poster="${item.image}"><source src="${item.video}" type="${videoMime}">Your browser does not support this video.</video>`
      : `<img src="${item.image}" alt="${item.name}">`;
    const sizes = item.sizes ? `<p class="size-label">Choose a size</p><div class="sizes">${item.sizes.map((size) => `<button class="${size === selectedSize ? "selected" : ""}" data-size="${size}" aria-pressed="${size === selectedSize}">${size}</button>`).join("")}</div>` : `<p class="size-label">One size, made to go everywhere.</p><div class="sizes"><button class="selected" disabled>ONE SIZE</button></div>`;
    dialog.innerHTML = `<button class="dialog-close" aria-label="Close">×</button><div class="product-detail">${media}<div class="product-detail-copy"><p class="eyebrow">${item.category} · ${item.badge}</p><h2>${item.name}</h2><p class="rating"><span>★★★★★</span> &nbsp; ${item.rating} · ${item.reviews} happy reviews</p><p class="detail-price">${window.Niva.Currency.money(item.price)}</p><p class="detail-description">${item.description}</p>${sizes}<button class="button dark" data-add="${item.id}">Add to bag <span>↗</span></button></div></div>`;
    dialog.showModal();
  }
  dialog.addEventListener("close", () => dialog.querySelector("video")?.pause());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog || event.target.closest(".dialog-close")) dialog.close();
    const size = event.target.closest("[data-size]");
    if (size) {
      selectedSize = size.dataset.size;
      dialog.querySelectorAll("[data-size]").forEach((button) => {
        const active = button === size;
        button.classList.toggle("selected", active);
        button.setAttribute("aria-pressed", String(active));
      });
    }
    const addButton = event.target.closest("[data-add]");
    if (addButton) {
      window.Niva.Cart.add(addButton.dataset.add, selectedSize);
      dialog.close();
      document.querySelector("#open-cart").click();
    }
  });
  window.Niva.ProductModal = { show };
})();

```

## js/data/products.js

```text
window.Niva = window.Niva || {};

const photo = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1000&q=85`;
window.Niva.Data = {
  products: [
    { id: "soft-knit", name: "The Soft Knit", category: "Clothing", price: 2490, oldPrice: 2990, badge: "A little favourite", rating: "4.9", reviews: 38, image: photo("photo-1576566588028-4147f3842f27"), video: null, description: "Your reach-for-it-again layer. A relaxed, easy knit with a soft hand feel and just the right amount of room.", sizes: ["XS", "S", "M", "L", "XL"] },
    { id: "everyday-tote", name: "Everyday Tote", category: "Accessories", price: 1890, badge: "Made for more", rating: "4.8", reviews: 24, image: photo("photo-1590874103328-eac38a683ce7"), description: "Room for the day, and then a little more. A sturdy everyday carryall with comfortable shoulder straps." },
    { id: "weekend-shirt", name: "Weekend Shirt", category: "Clothing", price: 2190, badge: "Easy does it", rating: "4.9", reviews: 31, image: photo("photo-1598033129183-c4f50c736f10"), description: "An easy, lived-in shape for slow mornings and long lunches. Relaxed fit, soft collar, and a useful pocket.", sizes: ["XS", "S", "M", "L", "XL"] },
    { id: "little-vase", name: "Little Sunday Vase", category: "Home", price: 990, badge: "Small joy", rating: "4.7", reviews: 19, image: photo("photo-1578500494198-246f612d3b3d"), description: "A lovely home for a stem from the garden. Each vase has a gently varied, handmade finish." },
    { id: "everyday-watch", name: "The Everyday Watch", category: "Accessories", price: 3290, oldPrice: 3790, badge: "Just right", rating: "4.8", reviews: 17, image: photo("photo-1523275335684-37898b6baf30"), description: "A clean, easy-to-wear everyday timepiece with a calm, considered look." },
    { id: "soft-throw", name: "Sunday Soft Throw", category: "Home", price: 2790, badge: "Stay awhile", rating: "5.0", reviews: 12, image: photo("photo-1600210492486-724fe5c67fb0"), description: "For one more chapter and slow afternoons. A soft, generous throw that feels at home anywhere." },
    { id: "daylight-sneakers", name: "Daylight Sneakers", category: "Clothing", price: 2990, badge: "Go at your pace", rating: "4.8", reviews: 26, image: photo("photo-1542291026-7eec264c27ff"), description: "A comfortable, light-on-your-feet pair for a full day out. Easy to style and always ready to go.", sizes: ["36", "37", "38", "39", "40", "41"] },
    { id: "weekend-cap", name: "Easy Weekend Cap", category: "Accessories", price: 890, badge: "Out the door", rating: "4.7", reviews: 15, image: photo("photo-1588850561407-ed78c282e89b"), description: "A soft, adjustable cap for bright days and bad-hair days. A simple finishing touch." }
  ],
  find(id) { return window.Niva.Data.products.find((product) => product.id === id); }
};

```

## js/pages/checkout.js

```text
window.Niva = window.Niva || {};
(() => {
  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
  function render(root) {
    const cart = window.Niva.Cart, lines = cart.items(), money = window.Niva.Currency.money;
    if (!lines.length) {
      root.innerHTML = `<div class="checkout-shell"><div class="order-success"><h1>Your bag is waiting for you.</h1><p>Pick out something lovely and it will be right here.</p><a class="button dark" href="#shop" data-back>Explore the collection ↗</a></div></div>`;
      return;
    }
    const total = cart.subtotal(), free = total >= 2500;
    const summary = lines.map(({ product, size, qty }) => `<div class="summary-line"><img src="${product.image}" alt="${escapeHtml(product.name)}"><div><p>${escapeHtml(product.name)}</p><small>${size ? `Size ${escapeHtml(size)} · ` : ""}Qty ${qty}</small></div><span class="summary-price">${money(product.price * qty)}</span></div>`).join("");
    root.innerHTML = `<div class="checkout-shell"><a class="back-link" href="#shop" data-back>← &nbsp;Back to shopping</a><h1 class="checkout-title">A few little details.</h1><div class="checkout-layout"><form class="checkout-form" id="order-form"><h2>Where should we send the good things?</h2><div class="fields"><div class="field"><label for="name">Full name</label><input id="name" name="name" autocomplete="name" required></div><div class="field"><label for="email">Email address</label><input id="email" name="email" type="email" autocomplete="email" required></div><div class="field full"><label for="phone">Phone number</label><input id="phone" name="phone" type="tel" pattern="[0-9+() -]{8,16}" autocomplete="tel" required></div><div class="field full"><label for="address">Address</label><input id="address" name="address" autocomplete="street-address" required></div><div class="field"><label for="city">City</label><input id="city" name="city" required></div><div class="field"><label for="state">State</label><input id="state" name="state" required></div><div class="field"><label for="pin">PIN code</label><input id="pin" name="pin" inputmode="numeric" pattern="[0-9]{6}" required></div></div><fieldset class="delivery"><legend>Delivery</legend><label><span><input type="radio" name="delivery" value="standard" checked> Standard · 3–6 days</span><b>${free ? "Free" : money(99)}</b></label><label><span><input type="radio" name="delivery" value="express"> Express · 1–3 days</span><b>${money(199)}</b></label></fieldset><div class="demo-note"><strong>Demo checkout</strong><p>This sample order does not take payment or contact a store.</p></div><button class="button dark place-order">Place demo order ↗</button></form><aside class="summary-card"><h2>Your lovely things</h2><div class="summary-list">${summary}</div><div class="summary-row"><span>Subtotal</span><span>${money(total)}</span></div><div class="summary-row" id="delivery-cost"><span>Delivery</span><span>${free ? "Free" : money(99)}</span></div><div class="summary-row total"><span>Total</span><span id="total-cost">${money(total + (free ? 0 : 99))}</span></div><p class="fine-print">No payment will be taken on this demo site.</p></aside></div></div>`;
    root.querySelectorAll('[name="delivery"]').forEach((radio) => radio.addEventListener("change", () => {
      const fee = root.querySelector('[name="delivery"]:checked').value === "express" ? 199 : free ? 0 : 99;
      root.querySelector("#delivery-cost").lastElementChild.textContent = fee ? money(fee) : "Free";
      root.querySelector("#total-cost").textContent = money(total + fee);
    }));
    root.querySelector("#order-form").addEventListener("submit", (event) => {
      event.preventDefault();
      if (!event.currentTarget.reportValidity()) return;
      const firstName = new FormData(event.currentTarget).get("name").trim().split(/\s+/)[0];
      const order = `NV-${Date.now().toString().slice(-7)}`;
      const amount = root.querySelector("#total-cost").textContent;
      cart.clear();
      root.innerHTML = `<div class="checkout-shell"><div class="order-success"><div class="success-icon">✓</div><p class="eyebrow">A little something is on its way</p><h1>Thank you, ${escapeHtml(firstName)}.</h1><p>This is a sample confirmation. No real order was placed and no payment was taken.</p><div class="order-number">Order number &nbsp;<strong>${order}</strong><br>Total &nbsp;${amount}</div><a class="button dark" href="#shop" data-back>Back to the good things ↗</a></div></div>`;
    });
  }
  window.Niva.Checkout = { render };
})();

```

## js/services/currency.js

```text
window.Niva = window.Niva || {};
const inrFormatter = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
window.Niva.Currency = { money: (amount) => inrFormatter.format(amount) };

```

## js/services/storage.js

```text
window.Niva = window.Niva || {};
const CART_KEY = "niva-store-cart-v1";
window.Niva.Storage = {
  load() {
    try {
      const value = JSON.parse(window.localStorage.getItem(CART_KEY) || "[]");
      return Array.isArray(value) ? value.filter((line) => line && typeof line.id === "string" && typeof line.key === "string" && Number.isInteger(line.qty) && line.qty > 0) : [];
    } catch { return []; }
  },
  save(value) {
    try { window.localStorage.setItem(CART_KEY, JSON.stringify(value)); } catch { /* The cart still works for this visit. */ }
  }
};

```

## js/state/cart-store.js

```text
window.Niva = window.Niva || {};
(() => {
  const { find } = window.Niva.Data;
  let cart = window.Niva.Storage.load().filter((line) => find(line.id));
  const listeners = new Set();
  const items = () => cart.map((line) => ({ ...line, product: find(line.id) }));
  const count = () => cart.reduce((sum, line) => sum + line.qty, 0);
  const subtotal = () => items().reduce((sum, line) => sum + line.product.price * line.qty, 0);
  function notify() { window.Niva.Storage.save(cart); listeners.forEach((listener) => listener(items())); }
  window.Niva.Cart = {
    items, count, subtotal,
    add(id, size = null) {
      if (!find(id)) return;
      const key = `${id}:${size || "ONE-SIZE"}`;
      const line = cart.find((row) => row.key === key);
      if (line) line.qty += 1; else cart.push({ id, size, key, qty: 1 });
      notify();
    },
    change(key, amount) {
      const line = cart.find((row) => row.key === key);
      if (!line) return;
      line.qty += amount;
      if (line.qty < 1) cart = cart.filter((row) => row.key !== key);
      notify();
    },
    remove(key) { cart = cart.filter((row) => row.key !== key); notify(); },
    clear() { cart = []; notify(); },
    subscribe(listener) { listeners.add(listener); listener(items()); return () => listeners.delete(listener); }
  };
})();

```

## README.md

````text
# Niva Store

A responsive front-end e-commerce demo built with plain HTML, CSS, and vanilla JavaScript. Features product browsing, search and filters, size selection, a cart saved in the browser, quantity controls, and a sample checkout confirmation.

The site theme uses the supplied palette: rose `#CB7087`, pink `#EDBECA`, blush `#FFD6DC`, and warm cream `#FFF1E4`.

Product detail supports optional MP4 and WebM videos. Put a clip in `assets/videos/`, then set that product's `video` property in `js/data/products.js`, for example: `video: "assets/videos/soft-knit.mp4"`. Leave it as `null` when the product has no clip; its product photo will be shown instead. Use a web-ready, compressed video file.

## Run locally

Open `index.html` directly in a browser, or run `python -m http.server 5500` from this folder and visit `http://localhost:5500`. There are no build steps, packages, or frameworks.

The cart is saved in this browser with `localStorage` when the browser allows it. Product photos and fonts load from external services. Checkout is a demo: it does not submit an order to a store or take a payment.

## Structure

```text
niva-store/
├── index.html
├── README.md
├── assets/videos/
│   └── README.md
├── css/
│   ├── base.css
│   ├── responsive.css
│   ├── components/ (navbar, product-card, cart)
│   └── pages/ (home, checkout)
└── js/
    ├── app.js
    ├── data/products.js
    ├── state/cart-store.js
    ├── services/currency.js
    ├── components/navbar.js
    ├── components/product-grid.js
    ├── components/cart-drawer.js
    ├── components/product-modal.js
    └── pages/checkout.js
```

Edit products in `js/data/products.js`; page and component styles each have their own CSS file.

````
