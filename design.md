<!-- Landing Page v4 -->
<!DOCTYPE html><html class="light" lang="en" style=""><head>
<meta charset="utf-8">
<meta content="width=device-width, initial-scale=1.0" name="viewport">
<title>Shower of Flowers - Landing Page</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet">
<link href="https://fonts.googleapis.com" rel="preconnect">
<link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect">
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&amp;family=Work+Sans:ital,wght@0,100..900;1,100..900&amp;display=swap" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet">
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "on-background": "#1f1b11",
                        "tertiary-fixed": "#baeed3",
                        "secondary-fixed-dim": "#ffb3b1",
                        "primary-fixed-dim": "#e8c404",
                        "surface-tint": "#6f5d00",
                        "secondary-container": "#db313f",
                        "outline-variant": "#cfc6ac",
                        "inverse-surface": "#343024",
                        "on-secondary": "#ffffff",
                        "tertiary": "#386852",
                        "on-tertiary-container": "#366651",
                        "on-primary-fixed": "#221b00",
                        "on-secondary-fixed": "#410007",
                        "outline": "#7e7760",
                        "primary-fixed": "#ffe16a",
                        "on-tertiary-fixed": "#002114",
                        "surface-variant": "#eae2d0",
                        "surface-dim": "#e1d9c8",
                        "on-primary": "#ffffff",
                        "surface-container": "#f5eddb",
                        "surface-container-high": "#efe8d6",
                        "background": "#fff9ee",
                        "on-tertiary-fixed-variant": "#1e4f3b",
                        "on-tertiary": "#ffffff",
                        "on-primary-container": "#6d5b00",
                        "inverse-on-surface": "#f8f0de",
                        "on-error": "#ffffff",
                        "primary-container": "#f9d423",
                        "surface": "#fff9ee",
                        "secondary": "#b7102a",
                        "surface-container-lowest": "#ffffff",
                        "primary": "#6f5d00",
                        "on-surface": "#1f1b11",
                        "error-container": "#ffdad6",
                        "surface-bright": "#fff9ee",
                        "surface-container-highest": "#eae2d0",
                        "on-error-container": "#93000a",
                        "tertiary-fixed-dim": "#9fd2b7",
                        "on-secondary-fixed-variant": "#92001c",
                        "inverse-primary": "#e8c404",
                        "on-primary-fixed-variant": "#544600",
                        "on-surface-variant": "#4c4733",
                        "secondary-fixed": "#ffdad8",
                        "surface-container-low": "#fbf3e1",
                        "error": "#ba1a1a",
                        "on-secondary-container": "#fffbff",
                        "tertiary-container": "#aee2c7"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.25rem",
                        "lg": "0.5rem",
                        "xl": "0.75rem",
                        "full": "9999px"
                    },
                    "spacing": {
                        "container-max": "1280px",
                        "margin-mobile": "20px",
                        "margin-desktop": "64px",
                        "gutter": "24px",
                        "unit": "8px"
                    },
                    "fontFamily": {
                        "headline-xl": ["Playfair Display"],
                        "body-md": ["Work Sans"],
                        "label-md": ["Work Sans"],
                        "headline-lg-mobile": ["Playfair Display"],
                        "headline-lg": ["Playfair Display"],
                        "headline-md": ["Playfair Display"],
                        "body-lg": ["Work Sans"]
                    },
                    "fontSize": {
                        "headline-xl": ["64px", { "lineHeight": "72px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                        "body-md": ["16px", { "lineHeight": "24px", "fontWeight": "400" }],
                        "label-md": ["14px", { "lineHeight": "20px", "letterSpacing": "0.05em", "fontWeight": "600" }],
                        "headline-lg-mobile": ["32px", { "lineHeight": "40px", "fontWeight": "700" }],
                        "headline-lg": ["48px", { "lineHeight": "56px", "fontWeight": "700" }],
                        "headline-md": ["32px", { "lineHeight": "40px", "fontWeight": "600" }],
                        "body-lg": ["18px", { "lineHeight": "28px", "fontWeight": "400" }]
                    }
                }
            }
        }
    </script>
<style>
        .stylized-shadow {
            box-shadow: 4px 4px 0px 0px rgba(29, 78, 58, 0.1);
        }
    </style>
</head>
<body class="bg-background text-on-background font-body-md min-h-screen flex flex-col">
<!-- TopAppBar Component -->
<header class="bg-background dark:bg-surface text-primary dark:text-primary-fixed docked full-width top-0 border-b border-outline-variant dark:border-outline flat no shadows flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop py-4 z-40 sticky">
<button class="md:hidden text-primary dark:text-primary-fixed scale-95 duration-150 ease-in-out hover:bg-surface-variant/50 dark:hover:bg-surface-container-high p-2 rounded-full flex items-center justify-center">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 0;">menu</span>
</button>
<div class="hidden md:flex gap-6 items-center">
<a class="text-on-surface-variant dark:text-outline font-label-md text-label-md hover:bg-surface-variant/50 dark:hover:bg-surface-container-high px-3 py-2 rounded-md transition-colors" href="#">Reflect</a>
<a class="text-primary dark:text-primary-fixed font-bold font-label-md text-label-md hover:bg-surface-variant/50 dark:hover:bg-surface-container-high px-3 py-2 rounded-md transition-colors" href="#">Browse</a>
</div>
<h1 class="font-headline-md text-headline-md-mobile md:text-headline-md text-primary dark:text-primary-fixed-dim italic text-center flex-1 md:flex-none">Shower of Flowers</h1>
<div class="flex items-center gap-4">
<div class="w-10 h-10 rounded-full bg-tertiary-container overflow-hidden border border-outline-variant flex items-center justify-center">
<span class="text-sm font-label-md text-on-tertiary-container">SF</span>
</div>
</div>
</header>
<!-- Main Content Canvas -->
<main class="flex-1 flex flex-col pt-8 pb-32 md:pb-16 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full gap-16">
<!-- Hero Section -->
<section class="flex flex-col md:flex-row items-center justify-between gap-12 mt-8 md:mt-16">
<div class="flex-1 flex flex-col gap-6 md:pr-12">

<h2 class="font-headline-lg-mobile md:font-headline-xl text-headline-lg-mobile md:text-headline-xl text-on-background">
                    Cultivate Joy in Every <span class="text-secondary italic">Moment</span>.
                </h2>
<p class="font-body-lg text-body-lg text-on-surface-variant max-w-xl">
                    Discover a curated world of vibrant design and characterful expression. Let your creativity bloom with our latest experimental editorial pieces.
                </p>
<div class="flex flex-col sm:flex-row gap-4 mt-4">
<button class="bg-primary-container text-on-primary-container font-label-md text-label-md px-8 py-4 rounded-lg stylized-shadow hover:-translate-y-1 transition-transform border border-transparent">
                        Start Experiment
                    </button>
<button class="bg-transparent text-primary font-label-md text-label-md px-8 py-4 rounded-lg border border-primary hover:bg-surface-variant/30 transition-colors">
                        Explore Gallery
                    </button>
</div>
</div>
<div class="flex-1 w-full relative group">
<!-- Decorative blob behind image -->
<div class="absolute inset-0 bg-tertiary-container/30 rounded-3xl -rotate-6 scale-105 transition-transform group-hover:rotate-0 duration-500"></div>
<div class="relative rounded-3xl overflow-hidden border border-outline-variant bg-surface-container p-2 shadow-sm">
<img alt="Main Hero Illustration" class="w-full h-auto object-cover rounded-2xl aspect-square md:aspect-[4/5] bg-surface-variant" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBubv5b2-_RvthkuJMUU-FhjRUpbpVthJBsID9M2bWqltiZMXvUQJd6A24K0d_aONcC6isM4JhwuWYElZT075vl1TO74wFaXNk45F3P70HbrtDmQDD1SXF1OJuGJA46VJUM_UlF0wurH5DXZ_up9FncOaNxFi85FuL_RHqAZvEmzQPqDhmRrtAbf3n0jSUTQi-c4WGkiK5AKpad2WrkfaZ4OMstNKXMuCLeLELa6JNxweF1emSdCOrlBYeSP4bI16_77xtfjokmDFw">
</div>
<!-- Floating Element -->
<div class="absolute -bottom-6 -left-6 bg-surface p-4 rounded-2xl border border-outline-variant shadow-sm flex items-center gap-3 animate-bounce" style="animation-duration: 3s;">
<div class="w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center">
<span class="material-symbols-outlined text-on-secondary text-2xl">star</span>
</div>
<div>
<p class="font-label-md text-label-md text-on-surface">Featured Artist</p>
<p class="font-body-md text-sm text-on-surface-variant">Bloom Studio</p>
</div>
</div>
</div>
</section>
<!-- Feature Grid (Bento Style) -->
<section class="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
<!-- Large Card -->
<div class="md:col-span-2 bg-secondary-container/10 border border-secondary/20 rounded-2xl p-8 flex flex-col md:flex-row gap-8 relative overflow-hidden group">
<div class="flex-1 flex flex-col justify-center z-10">
<h3 class="font-headline-md text-headline-md text-on-background mb-4">Vibrant Expression</h3>
<p class="font-body-md text-body-md text-on-surface-variant mb-6">Embrace the bold and the beautiful. Our latest series focuses on unapologetic color and organic forms that break the grid.</p>
<a class="font-label-md text-label-md text-secondary flex items-center gap-2 w-fit group-hover:gap-4 transition-all" href="#">
                        Read Story <span class="material-symbols-outlined">arrow_forward</span>
</a>
</div>
<div class="flex-1 relative min-h-[200px]">
<div class="absolute right-0 top-1/2 -translate-y-1/2 w-48 h-48 bg-secondary-fixed rounded-full mix-blend-multiply opacity-70 blur-2xl"></div>
<img class="absolute inset-0 w-full h-full object-cover rounded-xl border border-outline-variant" data-alt="A stylized, modern illustrative portrait of a person holding a large, vibrant pink flower, set against a warm cream background. High contrast, clean lines, and a playful editorial feel. 50-100 words." src="https://lh3.googleusercontent.com/aida-public/AB6AXuB90E-sURi0Zc85AAfVlxinj3mubGGtRrNmWmBvYqMs8hoPNZX2qqBybq-QXYCI7qI1v1tO1rNT7RDf4Jsg0zvLSJXGw1pB6YghDYkTBQdluRKGdbfKIOtGPfIYDd8NT8YGX7K4uzqzWnZy-P3wZJol9fB1qxQqUxjrjRtO7DCTfafz0Czb9tAxjRU3WdumzUUt_jE1RaozJ_4HWDJB2eSv8HzbSGyO0XmSyMvI5hUvzKQ_rCXLg9s4dapqA0ln0_n335_AwuYoEBk">
</div>
</div>
<!-- Small Card 1 -->
<div class="bg-primary-container/10 border border-primary/20 rounded-2xl p-8 flex flex-col justify-between">
<div>
<span class="material-symbols-outlined text-4xl text-primary mb-4">palette</span>
<h3 class="font-headline-md text-xl font-bold text-on-background mb-2">Color Theory</h3>
<p class="font-body-md text-sm text-on-surface-variant">Exploring the emotional resonance of our primary palette.</p>
</div>
<div class="mt-6 flex gap-2">
<div class="w-8 h-8 rounded-full bg-secondary-container"></div>
<div class="w-8 h-8 rounded-full bg-primary-container"></div>
<div class="w-8 h-8 rounded-full bg-tertiary"></div>
</div>
</div>
</section>
</main>
<!-- BottomNavBar Component (Mobile Only) -->



</body></html>

<!-- Dashboard v4 -->
<!DOCTYPE html><html class="light" lang="en" style=""><head>
<meta charset="utf-8">
<meta content="width=device-width, initial-scale=1.0" name="viewport">
<title>Shower of Flowers - Reflect</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&amp;family=Work+Sans:ital,wght@0,100..900;1,100..900&amp;display=swap" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet">
<script id="tailwind-config">
        tailwind.config = {
          darkMode: "class",
          theme: {
            extend: {
              "colors": {
                      "on-background": "#1f1b11",
                      "tertiary-fixed": "#baeed3",
                      "secondary-fixed-dim": "#ffb3b1",
                      "primary-fixed-dim": "#e8c404",
                      "surface-tint": "#6f5d00",
                      "secondary-container": "#db313f",
                      "outline-variant": "#cfc6ac",
                      "inverse-surface": "#343024",
                      "on-secondary": "#ffffff",
                      "tertiary": "#386852",
                      "on-tertiary-container": "#366651",
                      "on-primary-fixed": "#221b00",
                      "on-secondary-fixed": "#410007",
                      "outline": "#7e7760",
                      "primary-fixed": "#ffe16a",
                      "on-tertiary-fixed": "#002114",
                      "surface-variant": "#eae2d0",
                      "surface-dim": "#e1d9c8",
                      "on-primary": "#ffffff",
                      "surface-container": "#f5eddb",
                      "surface-container-high": "#efe8d6",
                      "background": "#fff9ee",
                      "on-tertiary-fixed-variant": "#1e4f3b",
                      "on-tertiary": "#ffffff",
                      "on-primary-container": "#6d5b00",
                      "inverse-on-surface": "#f8f0de",
                      "on-error": "#ffffff",
                      "primary-container": "#f9d423",
                      "surface": "#fff9ee",
                      "secondary": "#b7102a",
                      "surface-container-lowest": "#ffffff",
                      "primary": "#6f5d00",
                      "on-surface": "#1f1b11",
                      "error-container": "#ffdad6",
                      "surface-bright": "#fff9ee",
                      "surface-container-highest": "#eae2d0",
                      "on-error-container": "#93000a",
                      "tertiary-fixed-dim": "#9fd2b7",
                      "on-secondary-fixed-variant": "#92001c",
                      "inverse-primary": "#e8c404",
                      "on-primary-fixed-variant": "#544600",
                      "on-surface-variant": "#4c4733",
                      "secondary-fixed": "#ffdad8",
                      "surface-container-low": "#fbf3e1",
                      "error": "#ba1a1a",
                      "on-secondary-container": "#fffbff",
                      "tertiary-container": "#aee2c7"
              },
              "borderRadius": {
                      "DEFAULT": "0.25rem",
                      "lg": "0.5rem",
                      "xl": "0.75rem",
                      "full": "9999px"
              },
              "spacing": {
                      "container-max": "1280px",
                      "margin-mobile": "20px",
                      "margin-desktop": "64px",
                      "gutter": "24px",
                      "unit": "8px"
              },
              "fontFamily": {
                      "headline-xl": [
                              "Playfair Display"
                      ],
                      "body-md": [
                              "Work Sans"
                      ],
                      "label-md": [
                              "Work Sans"
                      ],
                      "headline-lg-mobile": [
                              "Playfair Display"
                      ],
                      "headline-lg": [
                              "Playfair Display"
                      ],
                      "headline-md": [
                              "Playfair Display"
                      ],
                      "body-lg": [
                              "Work Sans"
                      ]
              },
              "fontSize": {
                      "headline-xl": [
                              "64px",
                              {
                                      "lineHeight": "72px",
                                      "letterSpacing": "-0.02em",
                                      "fontWeight": "700"
                              }
                      ],
                      "body-md": [
                              "16px",
                              {
                                      "lineHeight": "24px",
                                      "fontWeight": "400"
                              }
                      ],
                      "label-md": [
                              "14px",
                              {
                                      "lineHeight": "20px",
                                      "letterSpacing": "0.05em",
                                      "fontWeight": "600"
                              }
                      ],
                      "headline-lg-mobile": [
                              "32px",
                              {
                                      "lineHeight": "40px",
                                      "fontWeight": "700"
                              }
                      ],
                      "headline-lg": [
                              "48px",
                              {
                                      "lineHeight": "56px",
                                      "fontWeight": "700"
                              }
                      ],
                      "headline-md": [
                              "32px",
                              {
                                      "lineHeight": "40px",
                                      "fontWeight": "600"
                              }
                      ],
                      "body-lg": [
                              "18px",
                              {
                                      "lineHeight": "28px",
                                      "fontWeight": "400"
                              }
                      ]
              }
      },
          },
        }
      </script>
<style>
        .material-symbols-outlined {
          font-variation-settings:
          'FILL' 0,
          'wght' 400,
          'GRAD' 0,
          'opsz' 24
        }
        .filled-icon {
            font-variation-settings: 'FILL' 1;
        }
      </style>
</head>
<body class="bg-background text-on-background min-h-screen flex flex-col font-body-md overflow-x-hidden selection:bg-primary-container selection:text-on-primary-container">
<!-- TopAppBar -->
<header class="docked full-width top-0 z-40 bg-background border-b border-outline-variant flat no shadows transition-transform scale-100 ease-in-out md:hidden flex justify-between items-center w-full px-margin-mobile py-4 sticky top-0">
<button class="text-primary hover:bg-surface-variant/50 p-2 rounded-full transition-colors flex items-center justify-center">
<span class="material-symbols-outlined text-[24px]" data-icon="menu">menu</span>
</button>
<h1 class="font-headline-md text-headline-md-mobile text-primary italic text-center mx-auto">Shower of Flowers</h1>
<div class="h-10 w-10 rounded-full overflow-hidden border border-outline-variant flex-shrink-0 cursor-pointer">
<img class="w-full h-full object-cover" data-alt="A friendly, illustrative avatar of a yellow flower character with a simple, happy face, set against a warm cream background in a modern illustrative style." src="https://lh3.googleusercontent.com/aida-public/AB6AXuDDrKcYR7IgRDHeFl4fX92UOghWJX-PsVDhRs50QYU8n3FoHDxQhO7nfgKhYIRUsS0UggoxpK_gbPBBsqB3b0U1u5b6whHVHJq9Deg0vzQdBSVzMzJRWR2dQX5lwGo_FwmaIb0lM7yxnGIC7bcH34Q2pAG6JOPyx50zmAdagpIGFFoTYGB7bWj8foG8H3nB2bol8wVZHe_Osm77o6G9sT5evQtrYdUrvfXL8XVmHo8diWGrqeiTqn0MA99o_kQfpEP3U914lLo10-0">
</div>
</header>
<!-- Desktop Nav (Extrapolated from requirements) -->
<header class="hidden md:flex justify-between items-center w-full px-margin-desktop py-6 bg-background border-b border-outline-variant sticky top-0 z-40">
<div class="flex items-center gap-4">
<button class="text-primary hover:bg-surface-variant/50 p-2 rounded-full transition-colors">
<span class="material-symbols-outlined text-[28px]">menu</span>
</button>
<h1 class="font-headline-md text-headline-md text-primary italic">Shower of Flowers</h1>
</div>
<nav class="flex gap-8 items-center">
<a class="text-primary font-bold font-label-md text-label-md flex flex-col items-center gap-1 group" href="#">
<span class="material-symbols-outlined filled-icon">style</span>
<span class="">Reflect</span>
</a>
<a class="text-on-surface-variant hover:text-primary transition-colors font-label-md text-label-md flex flex-col items-center gap-1" href="#">
<span class="material-symbols-outlined">view_list</span>
<span class="">Browse</span>
</a>
<div class="h-12 w-12 rounded-full overflow-hidden border-2 border-outline-variant ml-4 cursor-pointer hover:border-primary transition-colors">
<img class="w-full h-full object-cover" data-alt="A friendly, illustrative avatar of a yellow flower character with a simple, happy face, set against a warm cream background in a modern illustrative style." src="https://lh3.googleusercontent.com/aida-public/AB6AXuB__r4eCzhmlybcZswpXAVvTYgnZmVUvregZyCr1aoK62hAk1KKuTwdqdjfm2i2ucfWtr5zO2_Aed0WbgRYuC_9cVVlfnRyixT9sj0e5lTTNqvR8xqgfg-RqVBLtiGbBxMt-uRU8Wgnq83StDt44L_5BReanr2YkulouVlZTUxSW7mbF9ZbrgUBX8mJ6Hv2K4y5uT3CDx4ePv_esS58H2l6YNHcISrCYPkWzbPST9DEMMdfKsI_vq76OXaAKSgYgQGa0XA-4HIbiVc">
</div>
</nav>
</header>
<!-- Main Content Canvas -->
<main class="flex-grow w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-8 md:py-16 pb-32 md:pb-16 flex flex-col">
<div class="text-center mb-12 md:mb-20 max-w-2xl mx-auto">
<h2 class="font-headline-lg-mobile md:font-headline-lg text-on-background mb-4">Choose Your Depth</h2>
<p class="font-body-lg text-on-surface-variant">Select a level of vulnerability to begin your reflective journey today.</p>
</div>
<!-- Bento Grid for Levels -->
<div class="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-gutter flex-grow items-stretch">
<!-- Icebreaker Card -->
<button class="group relative rounded-xl border border-outline-variant bg-surface-container overflow-hidden hover:shadow-[0_8px_24px_rgba(29,78,58,0.08)] transition-all duration-300 ease-out text-left h-full flex flex-col justify-between p-6 md:p-8 min-h-[300px]">
<div class="absolute inset-0 bg-primary-container/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
<div class="z-10">
<div class="w-12 h-12 bg-primary-container text-on-primary-container rounded-full flex items-center justify-center mb-6 border border-on-primary-container/20 shadow-sm group-hover:scale-110 transition-transform">
<span class="material-symbols-outlined text-[28px]">waving_hand</span>
</div>

<p class="font-body-md text-on-surface-variant">Light, fun questions to warm up and get comfortable. Perfect for casual reflection or starting a session.</p>
</div>
<div class="mt-8 flex justify-end z-10">
<span class="material-symbols-outlined text-primary group-hover:translate-x-2 transition-transform">arrow_forward</span>
</div>
</button>
<!-- Reflection Card (Primary Focus) -->
<button class="group relative rounded-xl border border-tertiary bg-surface-container overflow-hidden hover:shadow-[0_12px_32px_rgba(29,78,58,0.12)] transition-all duration-300 ease-out text-left h-full flex flex-col justify-between p-6 md:p-8 min-h-[300px] md:-mt-4">
<div class="absolute inset-0 bg-tertiary-container/20 pointer-events-none"></div>
<div class="z-10 relative">
<!-- Illustration Placeholder -->
<img alt="" class="absolute -top-10 -right-6 w-32 h-32 object-contain opacity-90 group-hover:scale-105 group-hover:rotate-3 transition-transform duration-500 pointer-events-none" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC2Dfb6dJ_O0x2oDlOO6GQ5WCFiG21nENS6PQBGOPUF3tUpuEJih_ZPERt6uuI4kQVILn2Vl1ynTGTv6rUNq-KaQOWu7i1IPjVO10XkH7-h2R-rU1kWtIKK7t7VlJ_X5ezIeb0DbY92EIlEgVyS84bWW5WweapbyZy7_rK8HTl7UE_H_z4ET3N8TDHpqvMJnk3vrcsgGjk4SKaclF-TR4b_bvW8dR8ncgRFVuIlb8G-dIgAbBIyyQzden9kK0hbJ-162yPFnIV-Rmk">
<div class="w-12 h-12 bg-tertiary text-on-tertiary rounded-full flex items-center justify-center mb-6 shadow-md group-hover:scale-110 transition-transform relative z-20">
<span class="material-symbols-outlined text-[28px]">psychology</span>
</div>

<p class="font-body-md text-on-surface-variant relative z-20">Thoughtful prompts to explore your daily experiences and moderate emotions. The core daily practice.</p>
</div>
<div class="mt-8 flex justify-between items-center z-10">

<span class="material-symbols-outlined text-tertiary group-hover:translate-x-2 transition-transform">arrow_forward</span>
</div>
</button>
<!-- Deep Vulnerability Card -->
<button class="group relative rounded-xl border border-outline-variant bg-surface-container overflow-hidden hover:shadow-[0_8px_24px_rgba(183,16,42,0.08)] transition-all duration-300 ease-out text-left h-full flex flex-col justify-between p-6 md:p-8 min-h-[300px]">
<div class="absolute inset-0 bg-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
<div class="z-10">
<div class="w-12 h-12 bg-secondary-container text-on-secondary-container rounded-full flex items-center justify-center mb-6 border border-secondary/20 shadow-sm group-hover:scale-110 transition-transform">
<span class="material-symbols-outlined text-[28px]">favorite</span>
</div>

<p class="font-body-md text-on-surface-variant">Challenging questions designed for profound self-discovery. Take your time with these.</p>
</div>
<div class="mt-8 flex justify-end z-10">
<span class="material-symbols-outlined text-secondary group-hover:translate-x-2 transition-transform">arrow_forward</span>
</div>
</button>
</div>
</main>
<!-- BottomNavBar (Mobile Only) -->



</body></html>

<!-- Random Question Card v4 -->
<!DOCTYPE html><html lang="en" style=""><head>
<meta charset="utf-8">
<meta content="width=device-width, initial-scale=1.0" name="viewport">
<title>Shower of Flowers - Reflect</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&amp;family=Work+Sans:ital,wght@0,100..900;1,100..900&amp;display=swap" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet">
<script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "on-background": "#1f1b11",
                        "tertiary-fixed": "#baeed3",
                        "secondary-fixed-dim": "#ffb3b1",
                        "primary-fixed-dim": "#e8c404",
                        "surface-tint": "#6f5d00",
                        "secondary-container": "#db313f",
                        "outline-variant": "#cfc6ac",
                        "inverse-surface": "#343024",
                        "on-secondary": "#ffffff",
                        "tertiary": "#386852",
                        "on-tertiary-container": "#366651",
                        "on-primary-fixed": "#221b00",
                        "on-secondary-fixed": "#410007",
                        "outline": "#7e7760",
                        "primary-fixed": "#ffe16a",
                        "on-tertiary-fixed": "#002114",
                        "surface-variant": "#eae2d0",
                        "surface-dim": "#e1d9c8",
                        "on-primary": "#ffffff",
                        "surface-container": "#f5eddb",
                        "surface-container-high": "#efe8d6",
                        "background": "#fff9ee",
                        "on-tertiary-fixed-variant": "#1e4f3b",
                        "on-tertiary": "#ffffff",
                        "on-primary-container": "#6d5b00",
                        "inverse-on-surface": "#f8f0de",
                        "on-error": "#ffffff",
                        "primary-container": "#f9d423",
                        "surface": "#fff9ee",
                        "secondary": "#b7102a",
                        "surface-container-lowest": "#ffffff",
                        "primary": "#6f5d00",
                        "on-surface": "#1f1b11",
                        "error-container": "#ffdad6",
                        "surface-bright": "#fff9ee",
                        "surface-container-highest": "#eae2d0",
                        "on-error-container": "#93000a",
                        "tertiary-fixed-dim": "#9fd2b7",
                        "on-secondary-fixed-variant": "#92001c",
                        "inverse-primary": "#e8c404",
                        "on-primary-fixed-variant": "#544600",
                        "on-surface-variant": "#4c4733",
                        "secondary-fixed": "#ffdad8",
                        "surface-container-low": "#fbf3e1",
                        "error": "#ba1a1a",
                        "on-secondary-container": "#fffbff",
                        "tertiary-container": "#aee2c7"
                    },
                    "borderRadius": {
                        "DEFAULT": "0.25rem",
                        "lg": "0.5rem",
                        "xl": "0.75rem",
                        "full": "9999px"
                    },
                    "spacing": {
                        "container-max": "1280px",
                        "margin-mobile": "20px",
                        "margin-desktop": "64px",
                        "gutter": "24px",
                        "unit": "8px"
                    },
                    "fontFamily": {
                        "headline-xl": ["Playfair Display"],
                        "body-md": ["Work Sans"],
                        "label-md": ["Work Sans"],
                        "headline-lg-mobile": ["Playfair Display"],
                        "headline-lg": ["Playfair Display"],
                        "headline-md": ["Playfair Display"],
                        "body-lg": ["Work Sans"]
                    },
                    "fontSize": {
                        "headline-xl": ["64px", { "lineHeight": "72px", "letterSpacing": "-0.02em", "fontWeight": "700" }],
                        "body-md": ["16px", { "lineHeight": "24px", "fontWeight": "400" }],
                        "label-md": ["14px", { "lineHeight": "20px", "letterSpacing": "0.05em", "fontWeight": "600" }],
                        "headline-lg-mobile": ["32px", { "lineHeight": "40px", "fontWeight": "700" }],
                        "headline-lg": ["48px", { "lineHeight": "56px", "fontWeight": "700" }],
                        "headline-md": ["32px", { "lineHeight": "40px", "fontWeight": "600" }],
                        "body-lg": ["18px", { "lineHeight": "28px", "fontWeight": "400" }]
                    }
                }
            }
        }
    </script>
<style>
        body { background-color: #fff9ee; color: #1f1b11; }
        .illustrative-shadow { box-shadow: 4px 4px 0px rgba(29, 78, 58, 0.1); }
    </style>
</head>
<body class="bg-background text-on-background font-body-md antialiased min-h-screen flex flex-col">
<!-- TopAppBar -->
<header class="bg-background text-primary docked full-width top-0 border-b border-outline-variant flat no shadows flex justify-between items-center w-full px-margin-mobile py-4 sticky z-40 hidden md:flex">
<div class="flex items-center gap-4">
<button class="text-on-surface-variant hover:bg-surface-variant/50 rounded-full p-2 scale-95 duration-150 ease-in-out transition-transform">
<span class="material-symbols-outlined">menu</span>
</button>
<span class="font-headline-md text-headline-md-mobile text-primary italic">Shower of Flowers</span>
</div>
<nav class="flex gap-6">
<a class="text-primary font-bold hover:bg-surface-variant/50 px-4 py-2 rounded-lg scale-95 duration-150 ease-in-out transition-transform flex items-center gap-2" href="#">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">style</span>
                Reflect
            </a>
<a class="text-on-surface-variant hover:bg-surface-variant/50 px-4 py-2 rounded-lg scale-95 duration-150 ease-in-out transition-transform flex items-center gap-2" href="#">
<span class="material-symbols-outlined">view_list</span>
                Browse
            </a>
<a class="text-on-surface-variant hover:bg-surface-variant/50 px-4 py-2 rounded-lg scale-95 duration-150 ease-in-out transition-transform flex items-center gap-2" href="#">
<span class="material-symbols-outlined">person_outline</span>
                Profile
            </a>
</nav>
<button class="w-10 h-10 rounded-full overflow-hidden border border-outline-variant scale-95 duration-150 ease-in-out transition-transform">
<img alt="User Avatar" class="w-full h-full object-cover" data-alt="A small, circular avatar illustration of a friendly flower character with a happy, whimsical face. The flower has bright, sunny yellow petals and a soft pink center, drawn in a modern, editorial illustrative style with light textures. It sits against a warm cream background, blending playful energy with a premium aesthetic." src="https://lh3.googleusercontent.com/aida-public/AB6AXuBJhC2DUSBZm7VdbGjU7cte5XT58ImWfP2B5uWYD1_HP2xlFFT2ReXCkH0ODUgMQ-3y7izZTsKhlGcyyzOxNF5JzSkicxVC2qbGBldf6Bjo0RqXzLTuJj1z2ieWPiBkj6lNjcPlXrdHjbmg23HQsYqGdL0lyMsHF_Bm_9gMFVzSeKZjMLDK68JOkAVmDfRyVmGkmsrrNJ4lOOJcGJVJGcmtw6_lxFgU4G-GM09ufQV_Ya2jdZnZz83iGE7Zj-K0eu_7YgoL7qdgOtw">
</button>
</header>
<!-- Main Content Canvas -->
<main class="flex-grow flex items-center justify-center p-margin-mobile md:p-margin-desktop pb-32 md:pb-margin-desktop">
<div class="max-w-3xl w-full">
<!-- Glassmorphism/Illustrative Card -->
<div class="bg-surface-container rounded-[32px] p-8 md:p-12 relative border border-outline-variant/30 illustrative-shadow overflow-hidden flex flex-col md:flex-row gap-8 items-center min-h-[60vh]">
<!-- Background subtle tone -->
<div class="absolute inset-0 bg-primary-container opacity-[0.03] pointer-events-none"></div>
<!-- Companion Illustration -->
<div class="w-48 h-48 md:w-64 md:h-64 flex-shrink-0 relative z-10">
<img alt="Companion Illustration" class="w-full h-full object-contain filter drop-shadow-md" src="https://lh3.googleusercontent.com/aida-public/AB6AXuALnN3Y0CD2-nnxn0CYQahb28Nb15pDMVTfzmHIC5NEuVuVVEJDsy-tJsN9SF7C_gVrUYPticYUgKGd5G-P6Ub2syOkNceXZALuyFlcP6SShz42oYoItFom0s4-XPoWOhRRv1HrVQVlCxeg109OP3PQVAC_pZVVo11hewG69EpyiaLUToHq2FhMWYXX1xxtr1WCxbFN1wv9fa6v2eZ4b1xebEUF8RZgTZccFHEKs8unqIMEQACbgUR0KYA2fpCe5f9n1YDdrOivjFE">
</div>
<!-- Content Area -->
<div class="flex-grow flex flex-col justify-center relative z-10 w-full text-center md:text-left">
<!-- Meta/Tag -->

<!-- Question -->
<h2 class="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-background mb-8 leading-tight">
                        What is a memory you have that feels more like a dream than reality?
                    </h2>
<!-- Actions -->
<div class="mt-auto flex flex-col sm:flex-row items-center gap-4 pt-8 border-t border-outline-variant/50 w-full">
<button class="bg-primary-container text-on-primary-container text-label-md px-8 py-4 rounded-xl w-full sm:w-auto hover:bg-primary-fixed transition-colors flex items-center justify-center gap-2 illustrative-shadow group font-headline-md">
                            Next Question
                            <span class="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
</button>
<div class="flex items-center gap-3 ml-0 sm:ml-auto mt-4 sm:mt-0">
<span class="text-label-md text-on-surface-variant font-headline-md">Asked &amp; Answered</span>
<label class="relative inline-flex items-center cursor-pointer">
<input class="sr-only peer" type="checkbox" value="">
<div class="w-11 h-6 bg-surface-variant peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-on-primary after:border-on-primary after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-tertiary"></div>
</label>
</div>
</div>
</div>
</div>
</div>
</main>
<!-- BottomNavBar (Mobile Only) -->



</body></html>

<!-- Question List View v4 -->
<!DOCTYPE html><html lang="en" style=""><head>
<meta charset="utf-8">
<meta content="width=device-width, initial-scale=1.0" name="viewport">
<title>Shower of Flowers - Question List</title>
<script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;1,600;1,700&amp;family=Work+Sans:wght@400;600&amp;display=swap" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet">
<link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet">
<style>
        .material-symbols-outlined {
          font-variation-settings:
          'FILL' 0,
          'wght' 400,
          'GRAD' 0,
          'opsz' 24
        }
    </style>
<script id="tailwind-config">
        tailwind.config = {
          darkMode: "class",
          theme: {
            extend: {
              "colors": {
                      "on-background": "#1f1b11",
                      "tertiary-fixed": "#baeed3",
                      "secondary-fixed-dim": "#ffb3b1",
                      "primary-fixed-dim": "#e8c404",
                      "surface-tint": "#6f5d00",
                      "secondary-container": "#db313f",
                      "outline-variant": "#cfc6ac",
                      "inverse-surface": "#343024",
                      "on-secondary": "#ffffff",
                      "tertiary": "#386852",
                      "on-tertiary-container": "#366651",
                      "on-primary-fixed": "#221b00",
                      "on-secondary-fixed": "#410007",
                      "outline": "#7e7760",
                      "primary-fixed": "#ffe16a",
                      "on-tertiary-fixed": "#002114",
                      "surface-variant": "#eae2d0",
                      "surface-dim": "#e1d9c8",
                      "on-primary": "#ffffff",
                      "surface-container": "#f5eddb",
                      "surface-container-high": "#efe8d6",
                      "background": "#fff9ee",
                      "on-tertiary-fixed-variant": "#1e4f3b",
                      "on-tertiary": "#ffffff",
                      "on-primary-container": "#6d5b00",
                      "inverse-on-surface": "#f8f0de",
                      "on-error": "#ffffff",
                      "primary-container": "#f9d423",
                      "surface": "#fff9ee",
                      "secondary": "#b7102a",
                      "surface-container-lowest": "#ffffff",
                      "primary": "#6f5d00",
                      "on-surface": "#1f1b11",
                      "error-container": "#ffdad6",
                      "surface-bright": "#fff9ee",
                      "surface-container-highest": "#eae2d0",
                      "on-error-container": "#93000a",
                      "tertiary-fixed-dim": "#9fd2b7",
                      "on-secondary-fixed-variant": "#92001c",
                      "inverse-primary": "#e8c404",
                      "on-primary-fixed-variant": "#544600",
                      "on-surface-variant": "#4c4733",
                      "secondary-fixed": "#ffdad8",
                      "surface-container-low": "#fbf3e1",
                      "error": "#ba1a1a",
                      "on-secondary-container": "#fffbff",
                      "tertiary-container": "#aee2c7"
              },
              "borderRadius": {
                      "DEFAULT": "0.25rem",
                      "lg": "0.5rem",
                      "xl": "0.75rem",
                      "full": "9999px"
              },
              "spacing": {
                      "container-max": "1280px",
                      "margin-mobile": "20px",
                      "margin-desktop": "64px",
                      "gutter": "24px",
                      "unit": "8px"
              },
              "fontFamily": {
                      "headline-xl": [
                              "Playfair Display"
                      ],
                      "body-md": [
                              "Work Sans"
                      ],
                      "label-md": [
                              "Work Sans"
                      ],
                      "headline-lg-mobile": [
                              "Playfair Display"
                      ],
                      "headline-lg": [
                              "Playfair Display"
                      ],
                      "headline-md": [
                              "Playfair Display"
                      ],
                      "body-lg": [
                              "Work Sans"
                      ]
              },
              "fontSize": {
                      "headline-xl": [
                              "64px",
                              {
                                      "lineHeight": "72px",
                                      "letterSpacing": "-0.02em",
                                      "fontWeight": "700"
                              }
                      ],
                      "body-md": [
                              "16px",
                              {
                                      "lineHeight": "24px",
                                      "fontWeight": "400"
                              }
                      ],
                      "label-md": [
                              "14px",
                              {
                                      "lineHeight": "20px",
                                      "letterSpacing": "0.05em",
                                      "fontWeight": "600"
                              }
                      ],
                      "headline-lg-mobile": [
                              "32px",
                              {
                                      "lineHeight": "40px",
                                      "fontWeight": "700"
                              }
                      ],
                      "headline-lg": [
                              "48px",
                              {
                                      "lineHeight": "56px",
                                      "fontWeight": "700"
                              }
                      ],
                      "headline-md": [
                              "32px",
                              {
                                      "lineHeight": "40px",
                                      "fontWeight": "600"
                              }
                      ],
                      "body-lg": [
                              "18px",
                              {
                                      "lineHeight": "28px",
                                      "fontWeight": "400"
                              }
                      ]
              }
      },
          },
        }
      </script>
</head>
<body class="bg-background text-on-background font-body-md min-h-screen flex flex-col md:pb-0 pb-[80px]">
<!-- TopAppBar -->
<header class="bg-background dark:bg-surface border-b border-outline-variant dark:border-outline flat no shadows docked full-width top-0 z-40 sticky">
<div class="flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop py-4 max-w-container-max mx-auto">
<button class="text-primary dark:text-primary-fixed scale-95 duration-150 ease-in-out hover:bg-surface-variant/50 dark:hover:bg-surface-container-high p-2 rounded-full flex items-center justify-center">
<span class="material-symbols-outlined">menu</span>
</button>
<h1 class="font-headline-md text-headline-md-mobile text-primary dark:text-primary-fixed-dim italic text-center">Shower of Flowers</h1>
<button class="text-primary dark:text-primary-fixed scale-95 duration-150 ease-in-out hover:bg-surface-variant/50 dark:hover:bg-surface-container-high p-1 rounded-full flex items-center justify-center overflow-hidden w-10 h-10 bg-surface-container">
<span class="material-symbols-outlined">face</span>
</button>
</div>
<!-- Desktop Nav embedded in header for wider screens -->
<nav class="hidden md:flex justify-center items-center w-full pb-4 gap-8">
<a class="text-on-surface-variant dark:text-outline font-label-md text-label-md hover:bg-surface-variant/50 dark:hover:bg-surface-container-high px-4 py-2 rounded-full transition-colors" href="#">Reflect</a>
<a class="text-primary dark:text-primary-fixed font-bold font-label-md text-label-md border-b-2 border-primary pb-1" href="#">Browse</a>
<a class="text-on-surface-variant dark:text-outline font-label-md text-label-md hover:bg-surface-variant/50 dark:hover:bg-surface-container-high px-4 py-2 rounded-full transition-colors" href="#">Profile</a>
</nav>
</header>
<main class="flex-grow w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-8 md:py-12">
<!-- Hero Section -->
<section class="mb-12 rounded-xl overflow-hidden shadow-sm relative group border border-outline-variant/30">
<img alt="Community group" class="w-full h-64 md:h-96 object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBQLdkXIlmaWspFAmMHSlM9O8E6ozDwW3lrL7IMHif9aioqe4eICU1uobja0ryv47O_QPYxsuS07fDuBGYT0ekhn_E9p8FqiqN2Pm14P8J8UG_P8CypZMuUbn7u4-kjSZ4Z6QbAmrbn3R5CNS1dE7az4yZM8KCceW0myrvjQaSpzUW2DDiPhOzOiSlW_CnnU29Bs_sey6K1grpiZ-MMyLmOHx1G6KA73juRQoEQjokoMfJpK0FjVWmpi0ZnUPimzkDVKTh9OaihHsg">
<div class="absolute inset-0 bg-gradient-to-t from-on-background/80 to-transparent flex flex-col justify-end p-6 md:p-10">
<h2 class="font-headline-lg-mobile md:font-headline-lg text-on-primary mb-2">Community Reflections</h2>
<p class="font-body-md md:font-body-lg text-surface-container-highest max-w-2xl">Explore the questions shaping our collective experience. Dive into the thoughts of others and share your own.</p>
</div>
</section>
<!-- Filters / Controls -->
<div class="flex flex-wrap items-center justify-between gap-4 mb-8">
<div class="flex gap-2">
<button class="font-label-md text-label-md bg-primary text-on-primary px-4 py-2 rounded-full shadow-sm hover:bg-surface-tint transition-colors">All Questions</button>
<button class="font-label-md text-label-md bg-surface-container border border-outline-variant text-on-surface px-4 py-2 rounded-full hover:bg-surface-variant transition-colors">Unanswered</button>
<button class="font-label-md text-label-md bg-surface-container border border-outline-variant text-on-surface px-4 py-2 rounded-full hover:bg-surface-variant transition-colors">Answered</button>
</div>
<div class="relative w-full md:w-auto">
<span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline">search</span>
<input class="w-full md:w-64 pl-10 pr-4 py-2 rounded-lg bg-surface-container border border-outline-variant text-on-surface focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary font-body-md transition-all" placeholder="Search questions..." type="text">
</div>
</div>
<!-- Question List (Bento-ish Grid) -->
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
<!-- Unanswered Card 1 -->
<article class="bg-surface-container-lowest rounded-xl p-6 border border-outline-variant shadow-sm hover:shadow-md transition-shadow cursor-pointer flex flex-col h-full group relative overflow-hidden">
<div class="absolute top-0 right-0 w-24 h-24 bg-primary-container/10 rounded-bl-full -z-10 group-hover:scale-110 transition-transform"></div>
<div class="flex justify-between items-start mb-4">

<button class="text-outline hover:text-primary transition-colors"><span class="material-symbols-outlined">bookmark_border</span></button>
</div>
<h3 class="font-headline-md text-headline-md-mobile text-on-surface mb-4 flex-grow">What is a small detail about your daily routine that brings you unexpected joy?</h3>
<div class="flex items-center justify-between mt-auto pt-4 border-t border-surface-variant">
<div class="flex items-center gap-2">
<div class="w-8 h-8 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary text-xs font-bold">A</div>
<span class="font-label-md text-label-md text-on-surface-variant text-sm">Anonymous</span>
</div>
<div class="flex items-center text-on-surface-variant gap-1 text-sm">
<span class="material-symbols-outlined text-[18px]">chat_bubble_outline</span>
<span class="">12</span>
</div>
</div>
</article>
<!-- Unanswered Card 2 -->
<article class="bg-surface-container-lowest rounded-xl p-6 border border-outline-variant shadow-sm hover:shadow-md transition-shadow cursor-pointer flex flex-col h-full group relative overflow-hidden">
<div class="absolute top-0 right-0 w-24 h-24 bg-secondary-fixed-dim/10 rounded-bl-full -z-10 group-hover:scale-110 transition-transform"></div>
<div class="flex justify-between items-start mb-4">

<button class="text-outline hover:text-primary transition-colors"><span class="material-symbols-outlined">bookmark_border</span></button>
</div>
<h3 class="font-headline-md text-headline-md-mobile text-on-surface mb-4 flex-grow">When was the last time you felt truly understood by someone else?</h3>
<div class="flex items-center justify-between mt-auto pt-4 border-t border-surface-variant">
<div class="flex items-center gap-2">
<div class="w-8 h-8 rounded-full bg-primary-container flex items-center justify-center text-on-primary-container text-xs font-bold">M</div>
<span class="font-label-md text-label-md text-on-surface-variant text-sm">Maya</span>
</div>
<div class="flex items-center text-on-surface-variant gap-1 text-sm">
<span class="material-symbols-outlined text-[18px]">chat_bubble_outline</span>
<span class="">5</span>
</div>
</div>
</article>
<!-- Answered Card (Visually distinct) -->
<article class="bg-surface-container rounded-xl p-6 border border-outline-variant/50 shadow-sm opacity-80 cursor-pointer flex flex-col h-full relative">
<div class="flex justify-between items-start mb-4">

</div>
<h3 class="font-headline-md text-headline-md-mobile text-on-surface-variant mb-4 flex-grow line-clamp-3">If you could write a letter to your past self, what is the one piece of advice you would give?</h3>
<div class="bg-surface-variant/50 rounded-lg p-3 mb-4">
<p class="font-body-md text-sm text-on-surface-variant italic">"I would tell myself to worry less about the destination and focus more on the..."</p>
</div>
<div class="flex items-center justify-between mt-auto pt-4 border-t border-outline-variant/30">
<div class="flex items-center gap-2">
<div class="w-8 h-8 rounded-full bg-surface-dim flex items-center justify-center text-on-surface-variant text-xs font-bold">Y</div>
<span class="font-label-md text-label-md text-on-surface-variant text-sm">You</span>
</div>
</div>
</article>
<!-- Unanswered Card 3 -->
<article class="bg-surface-container-lowest rounded-xl p-6 border border-outline-variant shadow-sm hover:shadow-md transition-shadow cursor-pointer flex flex-col h-full group relative overflow-hidden md:col-span-2 lg:col-span-1">
<div class="absolute bottom-0 right-0 w-32 h-32 bg-primary-fixed/20 rounded-tl-full -z-10 group-hover:scale-110 transition-transform"></div>
<div class="flex justify-between items-start mb-4">

<button class="text-outline hover:text-primary transition-colors"><span class="material-symbols-outlined">bookmark_border</span></button>
</div>
<h3 class="font-headline-md text-headline-md-mobile text-on-surface mb-4 flex-grow">What creative pursuit have you always wanted to try but haven't yet?</h3>
<div class="flex items-center justify-between mt-auto pt-4 border-t border-surface-variant">
<div class="flex items-center gap-2">
<div class="w-8 h-8 rounded-full bg-tertiary flex items-center justify-center text-on-tertiary text-xs font-bold">L</div>
<span class="font-label-md text-label-md text-on-surface-variant text-sm">Leo</span>
</div>
<div class="flex items-center text-on-surface-variant gap-1 text-sm">
<span class="material-symbols-outlined text-[18px]">chat_bubble_outline</span>
<span class="">0</span>
</div>
</div>
</article>
</div>
<div class="mt-12 flex justify-center">
<button class="font-label-md text-label-md bg-surface border border-outline text-on-surface px-6 py-3 rounded-full hover:bg-surface-variant transition-colors flex items-center gap-2">
                Load More Questions
                <span class="material-symbols-outlined text-[18px]">expand_more</span>
</button>
</div>
</main>
<!-- BottomNavBar (Mobile Only) -->



</body></html>
