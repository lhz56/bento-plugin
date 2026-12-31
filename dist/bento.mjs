#!/usr/bin/env node
import { createRequire as __cr } from 'node:module'; const require = __cr(import.meta.url);
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf, __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from == "object" || typeof from == "function")
    for (let key of __getOwnPropNames(from))
      !__hasOwnProp.call(to, key) && key !== except && __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: !0 }) : target,
  mod
));

// electron/atlas-core.cjs
var require_atlas_core = __commonJS({
  "electron/atlas-core.cjs"(exports, module) {
    var SKIP2 = /* @__PURE__ */ new Set([
      "node_modules",
      ".git",
      "dist",
      "build",
      "out",
      ".next",
      ".nuxt",
      ".svelte-kit",
      ".venv",
      "venv",
      "env",
      "__pycache__",
      ".DS_Store",
      "Pods",
      ".turbo",
      "coverage",
      "target",
      "vendor",
      ".cache",
      ".idea",
      ".vscode",
      "bower_components",
      ".expo",
      ".parcel-cache",
      "release",
      "site-packages",
      ".mypy_cache",
      ".pytest_cache",
      ".gradle"
    ]), LANG = {
      ts: "TypeScript",
      tsx: "TypeScript",
      mts: "TypeScript",
      cts: "TypeScript",
      js: "JavaScript",
      jsx: "JavaScript",
      mjs: "JavaScript",
      cjs: "JavaScript",
      py: "Python",
      go: "Go",
      rs: "Rust",
      rb: "Ruby",
      php: "PHP",
      java: "Java",
      kt: "Kotlin",
      swift: "Swift",
      dart: "Dart",
      c: "C",
      h: "C",
      cc: "C++",
      cpp: "C++",
      cxx: "C++",
      hpp: "C++",
      cs: "C#",
      html: "HTML",
      htm: "HTML",
      css: "CSS",
      scss: "CSS",
      sass: "CSS",
      less: "CSS",
      vue: "Vue",
      svelte: "Svelte",
      astro: "Astro",
      sh: "Shell",
      bash: "Shell",
      zsh: "Shell",
      sql: "SQL",
      lua: "Lua",
      ex: "Elixir",
      exs: "Elixir",
      scala: "Scala",
      r: "R",
      jl: "Julia",
      zig: "Zig",
      nim: "Nim",
      nims: "Nim",
      hs: "Haskell",
      lhs: "Haskell",
      ml: "OCaml",
      mli: "OCaml",
      erl: "Erlang",
      hrl: "Erlang",
      clj: "Clojure",
      cljs: "Clojure",
      cljc: "Clojure",
      m: "Objective-C",
      mm: "Objective-C",
      fs: "F#",
      fsi: "F#",
      fsx: "F#",
      cr: "Crystal",
      odin: "Odin",
      gleam: "Gleam",
      nix: "Nix",
      pl: "Perl",
      pm: "Perl",
      f90: "Fortran",
      f95: "Fortran",
      f03: "Fortran",
      sol: "Solidity",
      sc: "Scala",
      kts: "Kotlin",
      groovy: "Groovy",
      elm: "Elm",
      purs: "PureScript",
      rkt: "Racket",
      scm: "Scheme",
      lisp: "Lisp",
      el: "Emacs Lisp",
      hx: "Haxe",
      ps1: "PowerShell",
      vb: "Visual Basic",
      pas: "Pascal",
      adb: "Ada",
      ads: "Ada",
      asm: "Assembly",
      cu: "CUDA",
      mojo: "Mojo",
      coffee: "CoffeeScript"
    }, READS_IMPORTS2 = /* @__PURE__ */ new Set([
      "TypeScript",
      "JavaScript",
      "Vue",
      "Svelte",
      "Astro",
      "Python",
      "Go"
    ]), DOC = /\.(md|mdx|markdown|txt|rst)$/i, DATA2 = /\.(json|jsonc|ya?ml|toml|ini|cfg|csv|xml|env|example|lock|prisma|graphql|gql|proto)$/i, ASSET = /\.(png|jpe?g|gif|svg|webp|avif|ico|icns|bmp|tiff?|mp4|webm|mov|mp3|wav|ogg|m4a|woff2?|ttf|otf|eot|pdf|zip|gz|wasm|glb|gltf|obj|psd|sketch|fig)$/i, LOCK2 = /(^|\/)(package-lock\.json|yarn\.lock|pnpm-lock\.yaml|bun\.lockb?|poetry\.lock|Cargo\.lock|Gemfile\.lock|composer\.lock|go\.sum|uv\.lock)$/, VENDOR_D = /* @__PURE__ */ new Set([
      "vendor",
      "vendored",
      "third_party",
      "third-party",
      "thirdparty",
      "3rdparty",
      "3rd_party",
      "extern",
      "external",
      "externals",
      "deps",
      "submodules",
      "bundled",
      "generated",
      "__generated__"
    ]), MADE_BY_TOOL = /\.(min|bundle|generated|pb)\.[a-z]+$|_pb2(_grpc)?\.py$|\.g\.dart$|\.freezed\.dart$|_generated\.[a-z]+$/i, SOFT_VENDOR_D = /* @__PURE__ */ new Set(["wrappers", "contrib"]), isVendored = (filePath, main) => {
      if (MADE_BY_TOOL.test(filePath)) return !0;
      let dirs = filePath.toLowerCase().split("/").slice(0, -1);
      if (dirs.some((d) => VENDOR_D.has(d))) return !0;
      let soft = dirs.findIndex((d) => SOFT_VENDOR_D.has(d)), lang = LANG[extOf(filePath)];
      return soft >= 0 && soft < dirs.length - 1 && !!lang && lang !== main;
    }, posix = {
      join(...parts) {
        let out = [];
        for (let part2 of parts.join("/").split("/"))
          !part2 || part2 === "." || (part2 === ".." && out.length && out[out.length - 1] !== ".." ? out.pop() : out.push(part2));
        return out.join("/") || ".";
      },
      dirname(p) {
        let i = p.lastIndexOf("/");
        return i < 0 ? "." : p.slice(0, i);
      }
    }, SHOWN_DOTFILES = /* @__PURE__ */ new Set([
      ".github",
      ".env.example",
      ".env.sample",
      ".env.local.example",
      ".eslintrc",
      ".eslintrc.json",
      ".eslintrc.js",
      ".eslintrc.cjs",
      ".prettierrc",
      ".babelrc",
      ".prettierrc.json"
    ]), skipName = (name) => SKIP2.has(name) || name.startsWith(".") && !SHOWN_DOTFILES.has(name), segs = (p) => p.toLowerCase().split("/"), has2 = (dirs, list2) => dirs.some((d) => list2.includes(d)), TEST_D = [
      "__tests__",
      "test",
      "tests",
      "spec",
      "specs",
      "e2e",
      "cypress",
      "playwright",
      "__mocks__",
      "fixtures",
      "testing",
      "testdata",
      "expected",
      "__snapshots__"
    ], DOC_D = ["docs", "doc", "documentation", "examples", "example", "demo", "demos", "samples"], SCRIPT_D = [
      "scripts",
      "script",
      "tools",
      "bin",
      ".github",
      "deploy",
      "infra",
      "terraform",
      "ci",
      "config",
      "configs",
      "k8s",
      "helm"
    ], DATA_D = [
      "models",
      "model",
      "schema",
      "schemas",
      "db",
      "database",
      "databases",
      "migrations",
      "migration",
      "prisma",
      "entities",
      "entity",
      "repositories",
      "repository",
      "seeds",
      "seed",
      "supabase",
      "drizzle",
      "sql",
      "dal",
      "orm",
      "convex",
      "store",
      "stores",
      "redux",
      "state"
    ], SERVER_D = [
      "api",
      "apis",
      "server",
      "servers",
      "backend",
      "routes",
      "route",
      "routers",
      "router",
      "controllers",
      "controller",
      "handlers",
      "handler",
      "endpoints",
      "middleware",
      "middlewares",
      "functions",
      "lambda",
      "lambdas",
      "webhooks",
      "resolvers",
      "graphql",
      "trpc",
      "actions",
      "cli",
      "commands",
      "command",
      "cmd",
      "cogs",
      "electron",
      "workers",
      "jobs",
      "tasks",
      "services",
      "service",
      "socket",
      "sockets",
      "bot",
      "netlify",
      "edge"
    ], UI_D = [
      "components",
      "component",
      "pages",
      "page",
      "app",
      "views",
      "view",
      "screens",
      "screen",
      "layouts",
      "layout",
      "ui",
      "templates",
      "template",
      "styles",
      "style",
      "css",
      "widgets",
      "public",
      "static",
      "assets",
      "theme",
      "themes",
      "frontend",
      "client",
      "web",
      "www",
      "renderer",
      "icons",
      "partials",
      "sections",
      "blocks",
      "features"
    ], UI_GENERIC = [
      "app",
      "client",
      "web",
      "www",
      "frontend",
      "renderer",
      "features",
      "public",
      "static"
    ], CONFIG_NAME = /^(package\.json|tsconfig.*\.json|jsconfig\.json|.*\.config\.[cm]?[jt]s|.*rc(\.json|\.js|\.cjs)?|dockerfile|docker-compose.*|compose\.ya?ml|makefile|procfile|requirements.*\.txt|setup\.py|setup\.cfg|pyproject\.toml|go\.mod|cargo\.toml|gemfile|composer\.json|.*\.toml|.*\.ya?ml|\.env\..*|manage\.py|vercel\.json|netlify\.toml|components\.json|turbo\.json|nx\.json|pubspec\.yaml|deno\.jsonc?|biome\.jsonc?|index\.d\.ts|.*\.d\.ts|next-env\.d\.ts)$/i, SERVER_NAME = /^(route|server|api|app|main|wsgi|asgi|views|urls|routes|bot|handler|handlers|worker|cli|index)\.(py|go|rb|php)$|^(route|server|api|middleware|worker|handler|main|preload)\.[cm]?[jt]s$/i, DATA_NAME = /^(models?|schema|db|database|store|entities|repository)\.(py|[cm]?[jt]s|rb|go)$|\.(sql|prisma)$/i;
    function classify(filePath, lang) {
      let parts = segs(filePath), name = parts[parts.length - 1], dirs = parts.slice(0, -1);
      return /\.(test|spec|e2e|stories|story)\.[a-z]+$/.test(name) || /^test_.*\.py$|_test\.(py|go)$|^tests\.py$/.test(name) || has2(dirs, TEST_D) || name === "conftest.py" ? ["support", "tests"] : DOC.test(name) || has2(dirs, DOC_D) ? ["support", "docs"] : CONFIG_NAME.test(name) && (dirs.length <= 1 || !lang || /\.d\.ts$|config\./.test(name)) ? ["support", "config"] : has2(dirs, SCRIPT_D) || /^(scripts?|tools)\//.test(filePath) ? ["support", "scripts"] : DATA2.test(name) && !lang ? ["support", "config"] : !lang && !/\.(sql|prisma)$/.test(name) ? [
        "support",
        /^(license|licence|readme|changelog|changes|authors|contributing|notice|copying)/.test(name) ? "docs" : "config"
      ] : DATA_NAME.test(name) || has2(dirs, DATA_D) ? ["data", ""] : has2(dirs, SERVER_D) || SERVER_NAME.test(name) ? /\.(css|scss|html|svg)$/.test(name) ? ["ui", ""] : ["server", ""] : /\.(jsx|tsx|vue|svelte|astro|html|htm|css|scss|sass|less)$/.test(name) || /^use[A-Z]/.test(filePath.split("/").pop()) ? ["ui", ""] : dirs.some((d) => UI_D.includes(d) && !UI_GENERIC.includes(d)) ? ["ui", ""] : ["logic", ""];
    }
    var UI_DEPS = [
      "react",
      "react-dom",
      "vue",
      "svelte",
      "preact",
      "solid-js",
      "@angular/core",
      "next",
      "nuxt",
      "astro",
      "lit",
      "gatsby",
      "react-native",
      "expo",
      "electron",
      "@sveltejs/kit",
      "@remix-run/react",
      "@builder.io/qwik",
      "ember-source",
      "alpinejs",
      "htmx.org",
      "jquery",
      "@tauri-apps/api",
      "django",
      "flask",
      "streamlit",
      "gradio",
      "dash",
      "nicegui",
      "pyqt5",
      "pyqt6",
      "pyside6",
      "kivy",
      "rails",
      "sinatra",
      "laravel/framework",
      "tauri",
      "yew",
      "leptos",
      "dioxus",
      "egui",
      "eframe",
      "iced",
      "gtk",
      "github.com/a-h/templ",
      "fyne.io/fyne",
      "github.com/wailsapp/wails"
    ], SERVER_DEPS = [
      "express",
      "fastify",
      "koa",
      "hono",
      "@nestjs/core",
      "@hapi/hapi",
      "restify",
      "polka",
      "h3",
      "elysia",
      "next",
      "nuxt",
      "@remix-run/node",
      "@sveltejs/kit",
      "socket.io",
      "ws",
      "@apollo/server",
      "apollo-server",
      "graphql-yoga",
      "@trpc/server",
      "discord.js",
      "telegraf",
      "grammy",
      "@slack/bolt",
      "electron",
      "firebase-functions",
      "@netlify/functions",
      "@vercel/node",
      "wrangler",
      "flask",
      "django",
      "fastapi",
      "starlette",
      "tornado",
      "aiohttp",
      "sanic",
      "bottle",
      "pyramid",
      "falcon",
      "quart",
      "litestar",
      "discord.py",
      "python-telegram-bot",
      "aiogram",
      "slack-bolt",
      "uvicorn",
      "gunicorn",
      "rails",
      "sinatra",
      "rack",
      "hanami",
      "roda",
      "laravel/framework",
      "symfony/http-kernel",
      "slim/slim",
      "github.com/gin-gonic/gin",
      "github.com/labstack/echo",
      "github.com/gofiber/fiber",
      "github.com/go-chi/chi",
      "github.com/gorilla/mux",
      "github.com/julienschmidt/httprouter",
      "github.com/bwmarrin/discordgo",
      "google.golang.org/grpc",
      "connectrpc.com/connect",
      "actix-web",
      "axum",
      "rocket",
      "warp",
      "tide",
      "poem",
      "tonic",
      "serenity",
      "teloxide"
    ], GO_COMMANDS = /^github\.com\/(spf13\/cobra|urfave\/cli|alecthomas\/kong|integrii\/flaggy|jesseduffield\/gocui|bep\/simplecobra|charmbracelet\/fang)(\/|$)/, GO_WEB = [
      ...SERVER_DEPS.filter((d) => /^github\.com\//.test(d)),
      "github.com/flamego/flamego",
      "gopkg.in/macaron.v1",
      "connectrpc.com/connect"
    ], DOOR_D = /* @__PURE__ */ new Set([
      "api",
      "apis",
      "server",
      "servers",
      "backend",
      "routes",
      "route",
      "routers",
      "router",
      "controllers",
      "controller",
      "handlers",
      "handler",
      "endpoints",
      "middleware",
      "middlewares",
      "lambda",
      "lambdas",
      "webhooks",
      "resolvers",
      "graphql",
      "trpc",
      "socket",
      "sockets",
      "bot",
      "netlify",
      "functions",
      "electron"
    ]), SERVES = /\bhttp\.(?:ListenAndServe(?:TLS)?|HandleFunc|NewServeMux)\(|\bhttps?\.createServer\(|\bHTTPServer\(\s*\(/, DOOR_NAME = /^(route|routes|server|api|urls|wsgi|asgi|views|handler|handlers|middleware|bot)\.[a-z]+$|^\+server\.[jt]s$/, JS_RX = /(?:^|[^\w.$])(?:import|export)\s+(?:type\s+)?(?:[\w*${}\s,]+\s+from\s+)?['"]([^'"\n]+)['"]|require\(\s*['"]([^'"\n]+)['"]\s*\)|import\(\s*['"]([^'"\n]+)['"]\s*\)/g, PY_RX = /^[ \t]*from[ \t]+([.\w]+)[ \t]+import[ \t]+(?:\(([^)]*)\)|([\w*, \t]+))|^[ \t]*import[ \t]+([\w., \t]+)/gm, GO_RX = /import\s*(?:\(\s*([\s\S]*?)\)|(?:([\w.]+)\s+)?"([^"]+)")/g, GO_IMPORT_LINE = /(?:^|\n)[ \t]*(?:([\w.]+)[ \t]+)?"([^"]+)"/g, GO_NOT_FIELD = String.raw`(^|[^\w.]|\.\.\.)`, GO_NAME = new RegExp(String.raw`${GO_NOT_FIELD}([A-Za-z_]\w*)`, "g"), GO_LOCAL = /(^|[^\w.])([A-Za-z_]\w*(?:\s*,\s*[A-Za-z_]\w*)*)\s*:=/g, GO_NOISE = /\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\\n])*"|`[^`]*`|'(?:\\.|[^'\\\n])+'/g, goCode = (text) => text.replace(GO_NOISE, " ");
    function goDeclared(code2) {
      let names = /* @__PURE__ */ new Set(), add = (list2) => list2.split(",").forEach((n) => names.add(n.trim())), inBlock = !1;
      for (let line of code2.split(`
`)) {
        if (inBlock) {
          if (line.startsWith(")")) inBlock = !1;
          else {
            let m2 = /^\t([A-Za-z_]\w*(?:\s*,\s*[A-Za-z_]\w*)*)/.exec(line);
            m2 && add(m2[1]);
          }
          continue;
        }
        let m;
        (m = /^func\s+([A-Za-z_]\w*)/.exec(line)) ? names.add(m[1]) : /^(?:type|var|const)\s*\(/.test(line) ? inBlock = !0 : (m = /^(?:type|var|const)\s+([A-Za-z_]\w*(?:\s*,\s*[A-Za-z_]\w*)*)/.exec(line)) && add(m[1]);
      }
      for (let n of ["_", "init", "main"]) names.delete(n);
      return names;
    }
    var NODE_BUILTIN = new Set(
      "assert buffer child_process cluster crypto dgram dns events fs http http2 https module net os path perf_hooks process querystring readline stream string_decoder timers tls tty url util v8 vm worker_threads zlib".split(
        " "
      )
    ), PY_STD = new Set(
      "__future__ abc argparse array ast asyncio base64 bisect builtins calendar collections concurrent contextlib copy csv ctypes dataclasses datetime decimal difflib email enum errno functools gc getpass glob gzip hashlib heapq hmac html http importlib inspect io ipaddress itertools json logging math mimetypes multiprocessing operator os pathlib pickle platform pprint queue random re secrets select shlex shutil signal socket sqlite3 ssl statistics string struct subprocess sys tempfile textwrap threading time timeit tkinter traceback types typing unittest urllib uuid warnings weakref xml zipfile zoneinfo code readline rlcompleter _typeshed sysconfig site atexit codecs locale numbers fractions cmath gettext keyword token tokenize dis pdb profile cProfile tracemalloc unicodedata binascii fnmatch filecmp graphlib http.server wsgiref xmlrpc sqlite3 curses getopt optparse configparser pkgutil runpy symtable stat struct marshal".split(
        " "
      )
    ), PY_ALIAS = {
      sklearn: "scikit-learn",
      cv2: "opencv-python",
      PIL: "pillow",
      bs4: "beautifulsoup4",
      yaml: "pyyaml",
      discord: "discord.py",
      telegram: "python-telegram-bot",
      jwt: "pyjwt",
      dotenv: "python-dotenv",
      psycopg2: "psycopg2",
      googleapiclient: "google-api-python-client",
      slack_sdk: "slack-sdk",
      slack_bolt: "slack-bolt",
      socketio: "python-socketio",
      huggingface_hub: "huggingface-hub",
      torch: "torch"
    }, JS_EXT = [
      "",
      ".ts",
      ".tsx",
      ".js",
      ".jsx",
      ".mjs",
      ".cjs",
      ".vue",
      ".svelte",
      ".astro",
      ".json",
      "/index.ts",
      "/index.tsx",
      "/index.js",
      "/index.jsx",
      "/index.mjs",
      "/index.vue"
    ], JSON_STRING = /"(?:\\.|[^"\\\n])*"/.source, JSON_COMMENTS = new RegExp(`(${JSON_STRING})|//[^\\n]*|/\\*[\\s\\S]*?\\*/`, "g"), JSON_TRAILING_COMMAS = new RegExp(`(${JSON_STRING})|,(\\s*[}\\]])`, "g");
    function jsonLoose(text) {
      try {
        return JSON.parse(
          String(text).replace(JSON_COMMENTS, (_m, str) => str || "").replace(JSON_TRAILING_COMMAS, (_m, str, close) => str || close)
        );
      } catch {
        return null;
      }
    }
    var extOf = (p) => (/\.([^./]+)$/.exec(p)?.[1] || "").toLowerCase(), isTextPath = (p) => !!(LANG[extOf(p)] || DOC.test(p) || DATA2.test(p) || /(^|\/)(Dockerfile|Makefile|Procfile|Gemfile|Pipfile|go\.mod|go\.work|CNAME|LICENSE|artisan)$/i.test(
      p
    )), skipPath = (p) => LOCK2.test(p) || ASSET.test(p) || /\.min\.(js|css)$/.test(p) || /(^|\/)(generated|__generated__)\//.test(p), MONO = /^(apps|packages|libs|lib|services|crates|modules|plugins|extensions|projects|components|sdks|tools)$/, ALWAYS = /^([^/]+\/)?(readme[^/]*|package\.json|pyproject\.toml|requirements[^/]*\.txt|setup\.py|pipfile|go\.mod|cargo\.toml|gemfile|composer\.json|pubspec\.yaml|[^/]+\.nimble|tsconfig\.json|jsconfig\.json|dockerfile|(docker-)?compose[^/]*\.ya?ml|\.env\.(example|sample))$/i, TESTY = /(^|\/)(__tests__|tests?|spec|specs|e2e|fixtures?|__mocks__|mocks?|testing|stories|__snapshots__|testdata|expected)(\/|$)|\.(test|spec|stories)\.[a-z]+$/i, DOCSY = /(^|\/)(docs?|examples?|demos?|samples?|benchmarks?)(\/|$)/i, NOT_MAIN = /* @__PURE__ */ new Set(["HTML", "CSS", "Shell", "SQL"]);
    function ownCodeOf(all) {
      let code2 = all.filter(
        (p) => LANG[extOf(p)] && !skipPath(p) && !TESTY.test(p) && !DOCSY.test(p)
      ), top = (list2) => {
        let n = {};
        for (let p of list2) {
          let lang = LANG[extOf(p)];
          NOT_MAIN.has(lang) || (n[lang] = (n[lang] || 0) + 1);
        }
        return Object.entries(n).sort((a, b) => b[1] - a[1])[0]?.[0] || "";
      }, main = top(code2.filter((p) => !isVendored(p))) || top(code2), vendored = code2.filter((p) => isVendored(p, main)).length;
      return { main, markVendored: vendored > 0 && vendored < code2.length - vendored };
    }
    function pickFiles(all, max = 3e3, own2 = ownCodeOf(all), prefer = []) {
      let cands = all.filter((p) => !skipPath(p) && isTextPath(p));
      if (cands.length <= max) return { picked: cands, of: cands.length };
      let area = (p) => {
        let s = p.split("/");
        return s.length > 2 && MONO.test(s[0]) ? `${s[0]}/${s[1]}` : s.length > 1 ? s[0] : ".";
      }, rank = (filePath) => (TESTY.test(filePath) ? 3 : 0) + (DOCSY.test(filePath) ? 2 : 0) + (LANG[extOf(filePath)] ? 0 : 1) + (own2.markVendored && isVendored(filePath, own2.main) ? 2 : 0) + filePath.split("/").length * 0.05, isOwn = (p) => rank(p) < 1, candSet = new Set(cands), keep2 = new Set(prefer.filter((p) => candSet.has(p)).slice(0, Math.floor(max / 4)));
      for (let p of cands.filter(
        (p2) => ALWAYS.test(p2) || MONO.test(p2.split("/")[0]) && /^[^/]+\/[^/]+\/(package\.json|tsconfig\.json|jsconfig\.json|go\.mod)$/.test(p2)
      ).slice(0, Math.floor(max / 10)))
        keep2.add(p);
      let fill = (list2, upTo) => {
        let groups = /* @__PURE__ */ new Map();
        for (let p of list2) {
          if (keep2.has(p)) continue;
          let a = area(p);
          groups.has(a) || groups.set(a, []), groups.get(a).push(p);
        }
        let queues = [...groups.values()].map((g) => g.sort((x, y) => rank(x) - rank(y)));
        for (let i = 0; keep2.size < upTo; i++) {
          let added = !1;
          for (let q of queues)
            i < q.length && keep2.size < upTo && (keep2.add(q[i]), added = !0);
          if (!added) break;
        }
      };
      return fill(cands.filter(isOwn), Math.floor(max * 0.8)), fill(cands, max), { picked: cands.filter((p) => keep2.has(p)), of: cands.length };
    }
    var MANIFEST = /(^|\/)(readme(\.[a-z]+)?|package\.json|pyproject\.toml|setup\.py|setup\.cfg|go\.mod|go\.work|cargo\.toml|dockerfile|procfile|manage\.py|index\.html|pnpm-workspace\.yaml|lerna\.json|tsconfig\.json|jsconfig\.json|requirements[^/]*\.txt|gemfile|composer\.json|pubspec\.yaml|deno\.jsonc?)$/i, ASIDE = /(^|\/)(examples?|samples?|demos?|playgrounds?|fixtures?|templates?|template-[\w-]+|sandbox|benchmarks?|bench|benchsuite|perf|e2e|docs?|website|site|vendor|test_suite|testsuite|fuzz)(\/|$)/i;
    function fetchFirst(all) {
      return all.filter(
        (p) => MANIFEST.test(p) && p.split("/").length <= 3 && (!/(^|\/)readme/i.test(p) || !p.includes("/")) && !TESTY.test(p) && !ASIDE.test(p) && !isVendored(p)
      ).sort((a, b) => a.split("/").length - b.split("/").length).slice(0, 60);
    }
    var BUILT_DIR = /^(dist|build|lib|out|es|esm|cjs|umd|types)\//;
    function findJs(set, base2) {
      for (let e of JS_EXT) if (set.has(base2 + e)) return base2 + e;
      let stripped = base2.replace(/\.(js|jsx|mjs|cjs|d\.ts|d\.mts|d\.cts)$/, "");
      for (let e of JS_EXT) if (set.has(stripped + e)) return stripped + e;
      return null;
    }
    function sourceOf(set, dir, spec) {
      if (typeof spec != "string" || !spec || /^[a-z]+:/i.test(spec)) return null;
      let rel = spec.replace(/^\.\//, "").replace(/^\//, ""), at = posix.join(dir || ".", rel), direct = set.has(at) ? at : findJs(set, at);
      if (direct) return direct;
      if (BUILT_DIR.test(rel)) {
        let src = rel.replace(BUILT_DIR, "").replace(/\.(d\.)?[cm]?[jt]sx?$/, "");
        for (let guess of [`src/${src}`, src, `src/${src.split("/").pop()}`])
          if (guess) {
            let found = findJs(set, posix.join(dir || ".", guess));
            if (found) return found;
          }
      }
      return null;
    }
    function pyFile(set, dir, mod) {
      let rel = String(mod).replace(/\./g, "/");
      for (let root of [dir, dir ? `${dir}/src` : "src"].filter((x) => x !== void 0)) {
        let b = root ? `${root}/${rel}` : rel;
        if (set.has(`${b}.py`)) return `${b}.py`;
        if (set.has(`${b}/__init__.py`)) return `${b}/__init__.py`;
      }
      return null;
    }
    var tomlSection = (text, name) => new RegExp(
      `^\\[${name.replace(/[.[\]]/g, "\\$&")}\\][ \\t]*$([\\s\\S]*?)(?=^\\[|(?![\\s\\S]))`,
      "m"
    ).exec(text)?.[1] || "", scriptLines = (block) => [
      ...block.matchAll(
        /^\s*["']?([\w.-]+)["']?\s*=\s*["']?([\w.]+):([\w.]+)["']?\s*(\[[^\]]*\])?/gm
      )
    ].map((m) => ({ name: m[1], mod: m[2], fn: m[3].split(".").pop(), extra: !!m[4] })), runsOf = (scripts, cmd2, depth = 0) => {
      let s = String(cmd2 || ""), via = /(?:npm|pnpm|yarn|bun)\s+(?:run\s+)?([\w:.-]+)|node\s+--run\s+([\w:.-]+)/.exec(s), next = via && (via[1] || via[2]);
      return next && depth < 2 && scripts[next] && !/^(install|i|add|exec|dlx|x|--)$/.test(next) ? [s, ...runsOf(scripts, scripts[next], depth + 1)] : [s];
    };
    function declaredEntries(all, read2) {
      let set = new Set(all), out = [], add = (p, why, how, dir, extra = {}) => {
        p && set.has(p) && !out.some((x) => x.p === p && x.how === how) && out.push({ p, why, how, dir, ...extra });
      }, manifests = fetchFirst(all);
      for (let m of manifests) {
        let name = m.split("/").pop().toLowerCase(), dir = posix.dirname(m) === "." ? "" : posix.dirname(m), text = read2(m);
        if (text != null)
          if (name === "package.json") {
            let j = jsonLoose(text);
            if (!j) continue;
            let bins = typeof j.bin == "string" ? [j.bin] : Object.values(j.bin || {});
            for (let b of bins) add(sourceOf(set, dir, b), "bin in package.json", "bin", dir);
            let dot = typeof j.exports == "string" ? j.exports : j.exports?.["."];
            dot == null && j.exports && typeof j.exports == "object" && !Object.keys(j.exports).some((k) => k.startsWith(".")) && (dot = j.exports);
            let targets = [], walk = (v, depth = 0) => {
              if (typeof v == "string") targets.push(v);
              else if (v && typeof v == "object" && depth < 4) {
                let keys = Object.keys(v).filter((k) => k !== "types" && k !== "typings");
                keys.sort((a, b) => +!/source/.test(b) - +!/source/.test(a));
                for (let k of keys) walk(v[k], depth + 1);
              }
            };
            walk(dot);
            for (let t of targets) add(sourceOf(set, dir, t), "exports in package.json", "main", dir);
            for (let k of ["source", "module", "main"])
              typeof j[k] == "string" && add(sourceOf(set, dir, j[k]), `${k} in package.json`, "main", dir);
            !j.main && !j.exports && !j.bin && !j.module && !j.private && add(
              findJs(set, posix.join(dir || ".", "index")),
              "what Node loads (no main in package.json)",
              "main",
              dir
            );
            let scripts = j.scripts || {}, deps = { ...j.dependencies, ...j.devDependencies };
            for (let key of ["start", "dev", "serve", "start:server", "server"])
              for (let run2 of runsOf(scripts, scripts[key])) {
                for (let tok of run2.match(/[\w./@()[\]-]+\.(?:[cm]?[jt]sx?|py)\b/g) || [])
                  /(^|\/)[^/]*(\.config\.|rc\.)[^/]*$/.test(tok) || add(sourceOf(set, dir, tok), `${key} script in package.json`, "start", dir);
                let into = /(?:--dir|--prefix|--cwd|-C)\s+([\w./-]+)|\bcd\s+([\w./-]+)\s*&&/.exec(run2);
                if (into) {
                  let sub = posix.join(dir || ".", into[1] || into[2]), subPkg = jsonLoose(read2(`${sub}/package.json`) || "");
                  if (subPkg) {
                    let html = `${sub}/index.html`;
                    if (set.has(html))
                      for (let s of htmlScripts(read2(html), sub, set))
                        add(s, `${key} script in package.json`, "start", sub);
                    typeof subPkg.main == "string" && add(sourceOf(set, sub, subPkg.main), `${key} script in package.json`, "start", sub);
                  }
                }
                /\belectron\s+\.(\s|$)/.test(run2) && typeof j.main == "string" && add(sourceOf(set, dir, j.main), "opens the app window (electron)", "start", dir), /\breact-scripts\s+start/.test(run2) && add(
                  findJs(set, posix.join(dir || ".", "src/index")),
                  "start script in package.json",
                  "start",
                  dir
                );
              }
            if (deps.next || /\bnext\s+(dev|start)/.test(Object.values(scripts).join(" ")))
              for (let base2 of [
                "app/layout",
                "src/app/layout",
                "pages/_app",
                "src/pages/_app",
                "app/page",
                "src/app/page"
              ])
                add(
                  findJs(set, posix.join(dir || ".", base2)),
                  "Next.js starts every page here",
                  "framework",
                  dir
                );
            deps.electron && typeof j.main == "string" && add(sourceOf(set, dir, j.main), "opens the app window (electron)", "start", dir);
          } else if (name === "pyproject.toml" || name === "setup.cfg" || name === "setup.py") {
            let optionalCli = /\[project\.optional-dependencies\][\s\S]*?^\s*cli\s*=/m.test(text), blocks = name === "pyproject.toml" ? [tomlSection(text, "project.scripts"), tomlSection(text, "tool.poetry.scripts")] : name === "setup.cfg" ? [/console_scripts\s*=\s*\n((?:[ \t]+.*\n?)*)/.exec(text)?.[1] || ""] : [
              (/console_scripts['"]?\s*[:=]\s*\[([\s\S]*?)\]/.exec(text)?.[1] || "").replace(
                /["',]/g,
                `
`
              )
            ];
            for (let block of blocks)
              for (let s of scriptLines(block))
                add(pyFile(set, dir, s.mod), `command in ${name}`, "script", dir, {
                  fn: s.fn,
                  optional: s.extra || optionalCli
                });
          } else if (name === "cargo.toml") {
            let hasPackage = /^\[package\]/m.test(text);
            for (let bin of text.split(/^\[\[bin\]\]/m).slice(1)) {
              let body = bin.split(/^\[/m)[0], path7 = /^\s*path\s*=\s*"([^"]+)"/m.exec(body)?.[1], binName = /^\s*name\s*=\s*"([^"]+)"/m.exec(body)?.[1], guess = path7 ? posix.join(dir || ".", path7) : [`src/bin/${binName}.rs`, `src/bin/${binName}/main.rs`, "src/main.rs"].map((x) => posix.join(dir || ".", x)).find((x) => set.has(x));
              add(guess, "[[bin]] in Cargo.toml", "bin", dir);
            }
            if (hasPackage) {
              let at = (x) => posix.join(dir || ".", x);
              add(at("src/main.rs"), "src/main.rs: the program", "bin", dir);
              for (let p of all)
                p.startsWith(at("src/bin/")) && /^[^/]+(\.rs|\/main\.rs)$/.test(p.slice(at("src/bin/").length)) && add(p, "a program in src/bin", "bin", dir);
              let lib = /^\[lib\][\s\S]*?^\s*path\s*=\s*"([^"]+)"/m.exec(text)?.[1];
              add(at(lib || "src/lib.rs"), "src/lib.rs: the library", "main", dir);
            }
          } else if (name === "dockerfile" || name === "procfile") {
            let lines = name === "dockerfile" ? text.match(/^\s*(?:CMD|ENTRYPOINT)\s+.*$/gim) || [] : text.match(/^\s*web\s*:.*$/gim) || [];
            for (let line of lines) {
              for (let tok of line.match(/[\w./-]+\.(?:[cm]?[jt]s|py)\b/g) || [])
                add(
                  sourceOf(set, "", tok),
                  `${name === "dockerfile" ? "the Dockerfile" : "the Procfile"} runs it`,
                  "start",
                  ""
                );
              let wsgi = /\b(?:gunicorn|uvicorn|waitress-serve|daphne)\b[^\n]*?\s([\w.]+)(?::\w+)?(\s|$)/.exec(
                line
              );
              wsgi && add(
                pyFile(set, "", wsgi[1]),
                `${name === "dockerfile" ? "the Dockerfile" : "the Procfile"} runs it`,
                "start",
                ""
              );
            }
          } else if (name === "index.html" && !/(^|\/)public\//.test(m))
            for (let s of htmlScripts(text, dir, set)) add(s, "index.html loads it", "start", dir);
          else name === "manage.py" && /DJANGO_SETTINGS_MODULE|execute_from_command_line/.test(text) && add(m, "Django starts here", "start", dir);
      }
      for (let p of all)
        /(^|\/)__main__\.py$/.test(p) && p.split("/").length <= 4 && !TESTY.test(p) && !ASIDE.test(p) && add(p, "__main__.py: what python -m runs", "pymain", posix.dirname(p));
      return out;
    }
    function htmlScripts(text, dir, set) {
      let out = [];
      for (let m of String(text || "").matchAll(/<script\b[^>]*\bsrc=["']([^"']+)["']/gi)) {
        let src = m[1];
        if (/^(https?:)?\/\//.test(src)) continue;
        let found = sourceOf(set, dir, src.replace(/^\//, "")) || sourceOf(set, "", src.replace(/^\//, ""));
        found && out.push(found);
      }
      return out;
    }
    var NAMED_START = /^(?:([\w@.-]+\/){0,2})(main|index|app|server|cli|__main__|manage)\.(?:[cm]?[jt]sx?|py|go|rs|c|cc|cpp)$|^cmd\/[^/]+\/main\.go$|^(?:[\w.-]+\/)?src\/(main|lib)\.rs$|^(?:[\w.-]+\/){0,2}src\/(main|index|app|server|cli)\.(?:[cm]?[jt]sx?|c)$/;
    function entryCandidates(all, read2) {
      let set = new Set(all), declared = declaredEntries(all, read2).map((x) => x.p), named = all.filter(
        (p) => NAMED_START.test(p) && !TESTY.test(p) && !ASIDE.test(p) && !isVendored(p) && !skipPath(p)
      ), first = [.../* @__PURE__ */ new Set([...declared, ...named.slice(0, 40)])], near = [], goDirs = /* @__PURE__ */ new Map();
      for (let p of all)
        if (p.endsWith(".go") && !p.endsWith("_test.go")) {
          let d = posix.dirname(p);
          goDirs.has(d) || goDirs.set(d, []), goDirs.get(d).push(p);
        }
      let goName = /^module\s+(\S+)/m.exec(read2("go.mod") || "")?.[1] || "";
      for (let p of first.slice(0, 30))
        near.push(...stepFrom(p, read2(p), set, goDirs, goName).slice(0, 6));
      return [.../* @__PURE__ */ new Set([...first, ...near])].slice(0, 80);
    }
    function stepFrom(p, text, set, goDirs = /* @__PURE__ */ new Map(), goName = "") {
      if (!text) return [];
      let out = [], dir = posix.dirname(p) === "." ? "" : posix.dirname(p);
      if (/\.(?:[cm]?[jt]sx?|vue|svelte)$/.test(p))
        for (let m of text.matchAll(/(?:from|import|require)\s*\(?\s*['"](\.{1,2}\/[^'"]+)['"]/g)) {
          let f = sourceOf(set, dir, m[1].replace(/^\.\//, "")) || findJs(set, posix.join(dir || ".", m[1]));
          f && out.push(f);
        }
      else if (/\.py$/.test(p)) {
        for (let m of text.matchAll(/^[ \t]*from[ \t]+(\.+)([\w.]*)[ \t]+import[ \t]+([\w, ]+)/gm)) {
          let base2 = dir;
          for (let i = 1; i < m[1].length; i++)
            base2 = posix.dirname(base2) === "." ? "" : posix.dirname(base2);
          let mods = m[2] ? [m[2]] : m[3].split(",").map((x) => x.trim().split(/\s/)[0]);
          for (let mod of mods) {
            let f = pyFile(set, base2, mod);
            f && out.push(f);
          }
        }
        for (let m of text.matchAll(/^[ \t]*(?:from|import)[ \t]+([A-Za-z_][\w.]*)/gm)) {
          let f = pyFile(set, "", m[1]) || pyFile(set, "", m[1].split(".").slice(0, -1).join("."));
          f && out.push(f);
        }
      } else if (/\.go$/.test(p)) {
        let name = goName;
        for (let m of text.matchAll(/"([\w.-]+\.[\w.-]+\/[^"]+)"/g)) {
          let dir2 = (name && m[1].startsWith(`${name}/`) ? m[1].slice(name.length + 1) : null) ?? [...goDirs.keys()].find((d) => d !== "." && m[1].endsWith(`/${d}`));
          dir2 && goDirs.has(dir2) && out.push(...goDirs.get(dir2).slice(0, 8));
        }
      } else if (/\.rs$/.test(p))
        for (let m of text.matchAll(/^\s*(?:pub(?:\([^)]*\))?\s+)?mod\s+(\w+)\s*;/gm))
          for (let c of [`${dir}/${m[1]}.rs`, `${dir}/${m[1]}/mod.rs`].map(
            (x) => x.replace(/^\//, "")
          ))
            set.has(c) && out.push(c);
      else if (/\.(c|cc|cpp|h)$/.test(p))
        for (let m of text.matchAll(/^\s*#\s*include\s+"([^"]+)"/gm)) {
          let h = posix.join(dir || ".", m[1]);
          set.has(h) && out.push(h);
          let c = h.replace(/\.h$/, ".c");
          c !== h && set.has(c) && out.push(c);
        }
      return [...new Set(out)].filter((x) => x !== p);
    }
    async function gatherFiles({
      all,
      sizes,
      get,
      max = 400,
      maxFile = 4e5,
      maxTotal = 12e6,
      atOnce = 16,
      onProgress
    }) {
      let texts = /* @__PURE__ */ new Map(), total = 0, done = 0, planned = 0, fetchAll = async (list2) => {
        let todo = list2.filter((p) => !texts.has(p) && (sizes.get(p) || 0) <= maxFile).filter((p) => (total += sizes.get(p) || 0) <= maxTotal);
        planned += todo.length;
        let next = 0, worker = async () => {
          for (; next < todo.length; ) {
            let path7 = todo[next++], text = await get(path7);
            text != null && texts.set(path7, text), onProgress?.(Math.round(++done / Math.max(planned, max / 4) * 100));
          }
        };
        return await Promise.all(Array.from({ length: atOnce }, worker)), todo;
      }, first = await fetchAll(fetchFirst(all)), read2 = (p) => texts.get(p) ?? null, prefer = entryCandidates(all, read2), second = await fetchAll(prefer), prefer2 = entryCandidates(all, read2), third = await fetchAll(prefer2.filter((p) => !prefer.includes(p))), { picked, of } = pickFiles(all, max, void 0, entryCandidates(all, read2)), rest = picked.filter((p) => !texts.has(p)).sort((a, b) => (sizes.get(a) || 0) - (sizes.get(b) || 0)), fourth = await fetchAll(rest);
      return { texts, picked, of, wanted: [...first, ...second, ...third, ...fourth] };
    }
    var WHY_CODE = {
      gomain: "defines main()",
      cmain: "defines main()",
      rsmain: "defines main()",
      pymain: "runs when started directly",
      listen: "starts a server",
      mount: "draws the app on the page",
      window: "opens the app window",
      pyapp: "makes the web app"
    }, NOT_THE_PROJECT = /(^|\/)(examples?|samples?|demos?|tutorials?|devtools|playgrounds?|sandbox|benchmarks?|bench|benchsuite|fuzz|perf|profiling|e2e|integration|docs?|docs_src|website|site|gallery|scripts?|tools?|devscripts|ci|contrib|extras?|hack|misc|test_suite|testsuite|vendor|templates?|template-[\w-]+)(\/|$)|^utils?\//i, START_NAME = /^(main|index|app|server|cli|__main__|manage|run|start|bin)$/, lineOf = (text, rx) => {
      let m = rx.exec(text);
      return m ? text.slice(0, m.index + (m[0].length - m[0].trimStart().length)).split(`
`).length : void 0;
    }, cTestMain = (text, at) => {
      let stack = [], lines = text.split(`
`);
      for (let i = 0; i < at - 1 && i < lines.length; i++) {
        let l = lines[i];
        /^\s*#\s*if/.test(l) ? stack.push(l) : /^\s*#\s*endif/.test(l) && stack.pop();
      }
      return stack.some((l) => /TEST|DEMO|EXAMPLE|SELFTEST|BENCH|STANDALONE|_MAIN\b/i.test(l));
    };
    function rankEntries({ files, idx, all, read: read2, name, declared, layersOk, partial }) {
      let set = new Set(all), repoName = String(name || "").split("/").pop().toLowerCase().replace(/\.(js|py|rs|go)$/, ""), textOf2 = (p) => files[idx.get(p)]?._t ?? (idx.has(p) ? null : read2(p)), own2 = files.filter((f) => f.lang && !f.vendored && f.sub !== "tests" && f.sub !== "docs"), ownIdx = new Set(own2.map((f) => idx.get(f.p))), rootPkg = jsonLoose(read2("package.json") || "") || null, rootCargo = read2("Cargo.toml") || "", workspaces = !!(rootPkg && rootPkg.workspaces) || set.has("pnpm-workspace.yaml") || set.has("lerna.json") || set.has("go.work") || /^\[workspace\]/m.test(rootCargo), parts = [];
      for (let m of fetchFirst(all)) {
        let base2 = m.split("/").pop().toLowerCase();
        if (!["package.json", "cargo.toml", "pyproject.toml", "setup.py", "go.mod"].includes(base2))
          continue;
        let dir = posix.dirname(m) === "." ? "" : posix.dirname(m);
        if (parts.some((x) => x.dir === dir)) continue;
        let text = read2(m) || "", partName = "", published = !0;
        if (base2 === "package.json") {
          let j = jsonLoose(text);
          partName = j?.name || "", published = !!j && !j.private;
        } else base2 === "cargo.toml" ? (partName = /^\[package\][\s\S]*?^\s*name\s*=\s*"([^"]+)"/m.exec(text)?.[1] || "", published = !!partName && !/^\s*publish\s*=\s*false/m.test(text)) : base2 === "go.mod" ? partName = /^module\s+(\S+)/m.exec(text)?.[1]?.split("/").pop() || "" : partName = /^\s*name\s*=\s*["']([^"']+)/m.exec(text)?.[1] || "";
        parts.push({ dir, name: partName, published, manifest: m });
      }
      let bare = (n) => String(n || "").replace(/^@[^/]+\//, "").toLowerCase(), rootDeclares = rootPkg && (rootPkg.bin || rootPkg.main || rootPkg.exports || rootPkg.module) && !rootPkg.private || /^\[package\]/m.test(rootCargo) || declared.some((d) => d.dir === "" && ["bin", "script", "main"].includes(d.how)), subParts = parts.filter(
        (x) => x.dir && !ASIDE.test(`${x.dir}/`) && !TESTY.test(`${x.dir}/`)
      ), primary = subParts.find((x) => bare(x.name) === repoName) || subParts.find((x) => x.dir.split("/").pop().toLowerCase() === repoName) || null, others = subParts.filter(
        (x) => x !== primary && x.published && !(primary && bare(x.name).startsWith(bare(primary.name)))
      ), mono = workspaces && !rootDeclares && others.length >= 2, cands = /* @__PURE__ */ new Map(), cand = (p) => (cands.has(p) || cands.set(p, { p, b: 0, d: 0, whys: [] }), cands.get(p)), pyRoots = parts.filter((x) => /pyproject|setup/.test(x.manifest));
      for (let d of declared) {
        let c = cand(d.p);
        if (c.how = c.how || d.how, c.whys.includes(d.why) || c.whys.push(d.why), c.declared = [...c.declared || [], d], d.fn) {
          c.fn = d.fn;
          let t = textOf2(d.p);
          t && (c.line = lineOf(t, new RegExp(`^\\s*(?:async\\s+)?def\\s+${d.fn}\\s*\\(`, "m")) || c.line);
        }
      }
      let codeFiles = files.filter(
        (f) => f.lang && !/\.(css|scss|sass|less|html?|json|md)$/i.test(f.p)
      );
      for (let f of codeFiles) {
        let t = f._t;
        if (!t) continue;
        let kind2 = null, line;
        if (f.lang === "Go" && /^package\s+main\b/m.test(t) && /^func\s+main\s*\(\s*\)/m.test(t))
          kind2 = "gomain", line = lineOf(t, /^func\s+main\s*\(/m);
        else if ((f.lang === "C" || f.lang === "C++") && /\.(c|cc|cpp|cxx)$/.test(f.p)) {
          let at = lineOf(t, /^(?:int|void)\s+main\s*\(|^main\s*\(|^int\s*\n\s*main\s*\(/m);
          at && !cTestMain(t, at) && ([kind2, line] = ["cmain", at]);
        } else if (f.lang === "Rust" && /(^|\/)(main\.rs|src\/bin\/.+\.rs)$/.test(f.p) && /^\s*(?:pub\s+)?(?:async\s+)?fn\s+main\s*\(/m.test(t))
          [kind2, line] = ["rsmain", lineOf(t, /^\s*(?:pub\s+)?(?:async\s+)?fn\s+main\s*\(/m)];
        else if (f.lang === "Python") {
          let app = /^(?:from|import)\s+(?:flask|fastapi|quart|sanic|starlette|litestar)\b/m.test(t) && lineOf(t, /^\w+\s*=\s*(?:Flask|FastAPI|Quart|Sanic|Starlette|Litestar)\(/m), runs = lineOf(t, /^if\s+__name__\s*==\s*['"]__main__['"]/m);
          app ? [kind2, line] = ["pyapp", app] : runs && ([kind2, line] = ["pymain", runs]);
        } else if (/Script/.test(f.lang || "") || f.lang === "Vue") {
          let mount = lineOf(
            t,
            /\bcreateRoot\s*\(|\bReactDOM\.render\s*\(|\bcreateApp\s*\([\s\S]{0,200}?\)\s*\.mount\(|\bnew\s+Vue\s*\(|\bhydrateRoot\s*\(/
          ), listen = lineOf(
            t,
            /\b(?:app|server|httpServer|fastify|srv|io)\.listen\s*\(\s*(?:\d|process\.env|port|PORT|config|options?\.port|args?\.port|\{\s*port)|\bserve\s*\(\s*\{[^}]*\bfetch\b|\bBun\.serve\s*\(/
          ), win = lineOf(t, /\bnew\s+BrowserWindow\s*\(|\bapp\.whenReady\s*\(/);
          win ? [kind2, line] = ["window", win] : mount ? [kind2, line] = ["mount", mount] : listen && ([kind2, line] = ["listen", listen]);
        }
        if (kind2) {
          let c = cand(f.p);
          c.b = Math.max(c.b, 1), c.code = kind2, c.line = c.line || line, c.whys.includes(WHY_CODE[kind2]) || c.whys.push(WHY_CODE[kind2]);
        }
        let base2 = (f.p.split("/").pop() || "").replace(/\.[^.]+$/, "").toLowerCase();
        START_NAME.test(base2) && f.p.split("/").length <= 4 && (cand(f.p).d = 1);
      }
      for (let f of codeFiles)
        if (f.lang === "Go" && f._t && !f.p.endsWith("_test.go")) {
          let pkg = /^package\s+(\w+)/m.exec(f._t)?.[1], base2 = (f.p.split("/").pop() || "").replace(/\.go$/, "");
          if (pkg && pkg !== "main" && base2 === pkg && f.p.split("/").length <= 2) {
            let c = cand(f.p);
            c.gopkg = !0, c.whys.includes("named after its package") || c.whys.push("named after its package");
          }
        }
      for (let part2 of pyRoots.length ? pyRoots : [{ dir: "", name: repoName }]) {
        let pkg = String(part2.name || repoName).toLowerCase().replace(/-/g, "_"), init = pyFile(set, part2.dir, pkg);
        if (init && /__init__\.py$/.test(init)) {
          let c = cand(init);
          c.pkg = !0, c.whys.includes("the package itself") || c.whys.push("the package itself");
        }
      }
      let reachOf = (p) => {
        let i = idx.get(p);
        if (i == null) return 0;
        let seen = /* @__PURE__ */ new Set([i]), queue = [i];
        for (; queue.length; )
          for (let j of files[queue.pop()].imp) seen.has(j) || (seen.add(j), queue.push(j));
        let n = 0;
        for (let j of seen) ownIdx.has(j) && n++;
        return own2.length ? (n - 1) / own2.length : 0;
      }, lib2 = (init) => {
        let t = textOf2(init) || "", lines = t.split(`
`).filter((l) => l.trim() && !/^\s*#/.test(l)), imports = lines.filter((l) => /^\s*(from|import)\s/.test(l)).length;
        return imports >= 4 && lines.length < 200 && (imports >= lines.length * 0.4 || /__all__/.test(t));
      }, kindIn = (dir) => {
        let inDir = (p) => !dir || p === dir || p.startsWith(`${dir}/`), d = declared.filter(
          (x) => inDir(x.p) && !NOT_THE_PROJECT.test(x.p.slice(dir ? dir.length + 1 : 0))
        ), hasHow = (...h) => d.some((x) => h.includes(x.how)), codes = [...cands.values()].filter(
          (c) => inDir(c.p) && c.code && !TESTY.test(c.p) && !NOT_THE_PROJECT.test(c.p.slice(dir ? dir.length + 1 : 0))
        ), has3 = (k) => codes.some((c) => c.code === k);
        if (!dir && !!rootPkg && !rootPkg.private && !rootPkg.bin && !!(rootPkg.main || rootPkg.exports || rootPkg.module) && !hasHow("framework") && !d.some((x) => /electron|Dockerfile|Procfile/.test(x.why))) return "lib";
        if (hasHow("framework") || d.some(
          (x) => x.how === "start" && /Django|Dockerfile|Procfile|index\.html|electron/.test(x.why)
        ) || has3("window") || has3("pyapp") || (has3("listen") || has3("mount")) && !d.some((x) => x.how === "main" && /exports|main in/.test(x.why)))
          return "app";
        let scripts = d.filter(
          (x) => x.how === "script" && !x.optional && !(/__init__\.py$/.test(x.p) && lib2(x.p) && !x.p.endsWith("__main__.py"))
        ), pyLib = d.some((x) => x.how === "script") && [...cands.values()].some((c) => c.pkg && inDir(c.p) && lib2(c.p));
        return hasHow("bin") || scripts.length && !pyLib ? (has3("gomain") || has3("cmain")) && layersOk.server ? "app" : "cli" : has3("gomain") || has3("cmain") || has3("rsmain") ? layersOk.server && !hasHow("main") || codes.some((c) => /main$/.test(c.code || "") && /(^|\/)server\.\w+$/.test(c.p)) ? "app" : "cli" : hasHow("start") && !hasHow("main") || layersOk.ui && !hasHow("main") && !d.length ? "app" : "lib";
      }, kind = mono ? "monorepo" : kindIn(primary && !rootDeclares ? primary.dir : ""), partKinds = mono ? subParts.filter((x) => x.published || x === primary || !x.name || /app|web|server|site/.test(x.dir)).slice(0, 12).map((x) => ({ dir: x.dir, name: x.name, kind: kindIn(x.dir) })) : [], linesIn = (dir) => own2.reduce((n, f) => n + (f.p.startsWith(`${dir}/`) ? f.lines : 0), 0), mainPart = mono ? primary?.dir || partKinds.find((x) => x.kind === "app" && !ASIDE.test(x.dir))?.dir || [...partKinds].sort((a, b) => linesIn(b.dir) - linesIn(a.dir))[0]?.dir || "" : primary && !rootDeclares ? primary.dir : "", kindAt = (p) => mono ? partKinds.filter((x) => p.startsWith(`${x.dir}/`)).sort((a, b) => b.dir.length - a.dir.length)[0]?.kind || "app" : kind, A = {
        lib: { main: 100, bin: 60, script: 55, start: 45, framework: 60, pymain: 40 },
        cli: { main: 70, bin: 110, script: 110, start: 60, framework: 60, pymain: 95 },
        app: { main: 90, bin: 70, script: 70, start: 105, framework: 100, pymain: 60 }
      }, B = {
        lib: {
          gomain: 40,
          cmain: 40,
          rsmain: 40,
          pymain: 20,
          listen: 25,
          mount: 25,
          window: 40,
          pyapp: 40
        },
        cli: {
          gomain: 100,
          cmain: 95,
          rsmain: 95,
          pymain: 50,
          listen: 40,
          mount: 30,
          window: 60,
          pyapp: 50
        },
        app: {
          gomain: 100,
          cmain: 95,
          rsmain: 90,
          pymain: 45,
          listen: 80,
          mount: 85,
          window: 95,
          pyapp: 85
        }
      }, out = [];
      for (let c of cands.values()) {
        let k = kindAt(c.p), kk = k === "monorepo" ? "lib" : k, f = files[idx.get(c.p)], score = 0, tier = "D";
        for (let d of c.declared || []) {
          let s = (A[kk][d.how] || 50) * (d.optional ? 0.6 : 1);
          s > score && ([score, tier] = [s, "A"]);
        }
        if (c.pkg) {
          let s = kk === "lib" ? 95 : 45;
          s > score && ([score, tier] = [s, "A"]);
        }
        if (c.gopkg && kk === "lib" && 90 > score && ([score, tier] = [90, "A"]), c.code) {
          let s = B[kk][c.code] || 30;
          s > score ? [score, tier] = [s, tier === "A" ? "A" : "B"] : score += 10;
        }
        let reach = reachOf(c.p);
        if (!(f?.used || 0) && reach > 0.15) {
          let s = 15 + 35 * Math.min(1, reach);
          s > score ? [score, tier] = [s, "C"] : score += 10 * Math.min(1, reach);
        }
        if (c.d && (10 > score ? [score, tier] = [10, "D"] : score += 4), !score) continue;
        let rel = mono && mainPart && c.p.startsWith(`${mainPart}/`) ? c.p.slice(mainPart.length + 1) : c.p, declaredBin = (c.declared || []).some((d) => d.how === "bin" || d.how === "script");
        TESTY.test(c.p) || /(^|\/)test_[^/]*\.py$|_test\.(go|c|py)$|(^|\/)(test|tests)\.py$/.test(c.p) ? score *= 0.04 : NOT_THE_PROJECT.test(rel) && !declaredBin && (score *= 0.12), (f?.vendored || isVendored(c.p)) && (score *= 0.05), /(^|\/)build\.rs$/.test(c.p) && (score *= 0.05);
        let partOf = parts.filter((x) => x.dir && c.p.startsWith(`${x.dir}/`)).sort((a, b) => b.dir.length - a.dir.length)[0];
        partOf && !partOf.published && partOf !== primary && !mono && (score *= 0.4), !mono && primary && !rootDeclares && !c.p.startsWith(`${primary.dir}/`) && (score *= 0.5), (/\.d\.[cm]?ts$/.test(c.p) || f && f.sub === "config" && !c.declared) && (score *= 0.2), (/(^|[-_/])(bench(mark)?s?|tests?|check|example|demo|gen[-_]?docs?|docs?gen|fuzz)([-_.]|$)/i.test(
          c.p.split("/").pop().replace(/\.[^.]+$/, "")
        ) || /(^|\/)cmd\/[^/]*(docs?|gen|bench|test|tool)[^/]*\//.test(c.p)) && (score *= 0.25);
        let depth = rel.split("/").length;
        score *= Math.max(0.6, 1 - 0.05 * Math.max(0, depth - 2)), mono && mainPart && !c.p.startsWith(`${mainPart}/`) && (score *= 0.7), score += 6 * Math.min(1, reach) + Math.min(4, Math.log10(1 + (f?.lines || 0))), out.push({
          p: c.p,
          score: Math.round(score * 10) / 10,
          tier,
          why: c.whys[0] || (c.d ? "named like a start" : "reaches much of the code"),
          whys: c.whys.slice(0, 3),
          ...c.line ? { line: c.line } : {},
          ...c.fn ? { fn: c.fn } : {}
        });
      }
      out.sort((a, b) => b.score - a.score || a.p.length - b.p.length);
      for (let e of out.slice(0, 5)) {
        let f = files[idx.get(e.p)], t = textOf2(e.p);
        if (!f || !t) continue;
        let real = t.split(`
`).filter((l) => l.trim() && !/^\s*(\/\/|#|\*|\/\*|"""|''')/.test(l)).length, local = [...new Set(f.imp.filter((j) => ownIdx.has(j) || files[j].lang))].filter(
          (j) => !/\.(css|scss|json|h|hh|hpp)$/.test(files[j].p)
        );
        if ((real <= 25 && local.length === 1 || local.length === 1 && /\bimport\(\s*['"][^'"]*\/dist\//.test(t)) && (e.then = files[local[0]].p), e.then && !e.line) {
          let name2 = e.then.split("/").pop().replace(/\.[^.]+$/, "").replace(/[^\w-]/g, ""), at = name2 && lineOf(t, new RegExp(`(?:require|import|from)\\b[^\\n]*\\b${name2}\\b`));
          at && (e.line = at);
        }
      }
      let top = out[0], second = out.find((e, i) => i > 0 && e.p !== top?.then), declaredAny = out.some((e) => e.tier === "A"), entryConf = !top || top.tier === "D" || partial && !declaredAny ? "unsure" : (top.tier === "A" || top.tier === "B") && (!second || top.score >= 2 * second.score) ? "sure" : top.tier === "C" && second && top.score < 1.3 * second.score ? "unsure" : "likely", family2 = !mono && primary && !rootDeclares ? subParts.filter(
        (x) => x !== primary && x.published && bare(x.name).startsWith(bare(primary.name))
      ).map((x) => x.dir) : [];
      return { entries: out.slice(0, 6), kind, entryConf, parts: partKinds, mainPart, family: family2 };
    }
    var FOLLOWED = /* @__PURE__ */ new Set(["TypeScript", "JavaScript", "Vue", "Svelte", "Astro", "Python", "Go"]), FOLLOW_CHARS = 25e7, FOLLOW_MS = 1e4;
    function analyzeFiles({ all, read: read2, size = () => 0, root, name, max }) {
      let set = new Set(all), files = [], idx = /* @__PURE__ */ new Map(), assets = 0, assetBytes = 0;
      for (let filePath of all)
        ASSET.test(filePath) && !LOCK2.test(filePath) && (assets++, assets <= 4e3 && (assetBytes += size(filePath)));
      let ownCode = ownCodeOf(all), declared = declaredEntries(all, read2), { picked, of } = pickFiles(all, max, ownCode, entryCandidates(all, read2)), objc = all.some((p) => /\.(h|mm|pbxproj)$/.test(p)), langOf = (filePath) => {
        let ext = extOf(filePath);
        return ext === "m" && !objc ? "MATLAB" : LANG[ext] || null;
      };
      for (let filePath of picked) {
        let lang = langOf(filePath), text = read2(filePath), lines = text == null ? 0 : text.split(`
`).length, [layer, sub] = classify(filePath, lang), file = { p: filePath, lang, lines, layer, sub, imp: [], ext: [] };
        (ownCode.markVendored && isVendored(filePath, ownCode.main) || MADE_BY_TOOL.test(filePath)) && (file.vendored = !0), text && lang && (file._t = text), idx.set(filePath, files.length), files.push(file);
      }
      let aliasesIn = (tc) => {
        let out = [], dir = posix.dirname(tc) === "." ? "" : posix.dirname(tc), j = jsonLoose(read2(tc) || ""), at = dir;
        if (!j?.compilerOptions?.paths && typeof j?.extends == "string" && j.extends.startsWith(".")) {
          let base2 = [j.extends, `${j.extends}.json`].map((x) => posix.join(dir, x)).find((x) => set.has(x)), parent = base2 && jsonLoose(read2(base2) || "");
          parent?.compilerOptions?.paths && (j = parent, at = posix.dirname(base2) === "." ? "" : posix.dirname(base2));
        }
        let ps = j?.compilerOptions?.paths || {}, baseUrl = posix.join(at, (j?.compilerOptions?.baseUrl || ".").replace(/^\.\/?/, ""));
        for (let [k, v] of Object.entries(ps)) {
          let from = k.replace(/\*$/, ""), to = String(v?.[0] || "").replace(/^\.\//, "").replace(/\*$/, "");
          out.push([from, posix.join(baseUrl === "." ? "" : baseUrl, to)]);
        }
        return out;
      }, aliases = [];
      for (let tc of ["tsconfig.json", "jsconfig.json"])
        set.has(tc) && aliases.push(...aliasesIn(tc));
      let nested = [];
      for (let p of all) {
        if (!/\/(tsconfig|jsconfig)\.json$/.test(p) || p.split("/").length > 6 || skipPath(p) || TESTY.test(p) || DOCSY.test(p)) continue;
        let list2 = aliasesIn(p);
        list2.length && nested.push({ dir: `${posix.dirname(p)}/`, list: list2 });
      }
      nested.sort((a, b) => b.dir.length - a.dir.length), aliases.some((a) => a[0] === "@/") || aliases.push(
        ["@/", set.has("src") || all.some((p) => p.startsWith("src/")) ? "src/" : ""],
        ["~/", all.some((p) => p.startsWith("src/")) ? "src/" : ""]
      ), aliases.sort(([a], [b]) => +!a - +!b);
      let tryJs = (base2) => {
        for (let e of JS_EXT) {
          let c = base2 + e;
          if (set.has(c)) return c;
        }
        let stripped = base2.replace(/\.(js|jsx|mjs|cjs)$/, "");
        for (let e of JS_EXT) {
          let c = stripped + e;
          if (set.has(c)) return c;
        }
        return null;
      }, workspace = [];
      for (let p of all) {
        if (!/\/package\.json$/.test(p) || p.split("/").length > 6 || skipPath(p) || TESTY.test(p) || DOCSY.test(p)) continue;
        let j = jsonLoose(read2(p) || "");
        if (!j || typeof j.name != "string" || !j.name || workspace.some((w) => w.name === j.name))
          continue;
        let exported = j.exports && (typeof j.exports == "string" ? j.exports : j.exports["."]), starts = [j.source, j.types, j.typings, j.module, j.main].concat(
          typeof exported == "string" ? [exported] : exported && typeof exported == "object" ? [exported.source, exported.types, exported.import, exported.default, exported.require] : []
        ).filter((x) => typeof x == "string");
        workspace.push({ name: j.name, dir: posix.dirname(p), starts });
      }
      workspace.sort((a, b) => b.name.length - a.name.length);
      let fromWorkspace = (spec) => {
        let pkg = workspace.find((w) => spec === w.name || spec.startsWith(`${w.name}/`));
        if (!pkg) return null;
        let sub = spec.slice(pkg.name.length + 1);
        if (sub) return tryJs(posix.join(pkg.dir, sub)) || tryJs(posix.join(pkg.dir, "src", sub)) || "";
        for (let start2 of pkg.starts) {
          let at = posix.join(pkg.dir, start2), found = tryJs(at) || tryJs(at.replace(/\.d\.ts$/, "")) || tryJs(
            posix.join(
              pkg.dir,
              start2.replace(/^\.\//, "").replace(/^(dist|build|lib|out)\//, "src/").replace(/\.d\.ts$|\.[cm]?js$/, "")
            )
          );
          if (found) return found;
        }
        return tryJs(posix.join(pkg.dir, "src/index")) || tryJs(posix.join(pkg.dir, "index")) || "";
      }, resolveJs = (from, spec) => {
        let base2 = null, catchAll = !1;
        if (spec.startsWith(".")) base2 = posix.join(posix.dirname(from), spec);
        else {
          for (let config of nested)
            if (from.startsWith(config.dir))
              for (let [a, to] of config.list) {
                let found2 = a && spec.startsWith(a) && tryJs(posix.join(to, spec.slice(a.length)));
                if (found2) return found2;
              }
          for (let [a, to] of aliases)
            if (spec.startsWith(a)) {
              base2 = posix.join(to, spec.slice(a.length)), catchAll = a === "";
              break;
            }
        }
        if (base2 == null) return fromWorkspace(spec);
        let found = tryJs(base2);
        if (found) return found;
        if (/(^|\/)(dist|build)\//.test(base2)) {
          let src = tryJs(base2.replace(/(^|\/)(dist|build)\//, "$1src/").replace(/\.[cm]?js$/, ""));
          if (src) return src;
        }
        return catchAll ? fromWorkspace(spec) : "";
      }, pyRoots = ["", "src/", "app/"], projectRoots = [];
      for (let p of all) {
        let m = /^(.+\/)(?:pyproject\.toml|setup\.py|setup\.cfg)$/.exec(p);
        if (m)
          for (let r of [m[1], `${m[1]}src/`])
            !pyRoots.includes(r) && !projectRoots.includes(r) && projectRoots.push(r);
      }
      let resolvePy = (from, mod, names) => {
        let out = [], roots = projectRoots.length ? [
          ...projectRoots.filter((r) => from.startsWith(r)).sort((a, b) => b.length - a.length),
          ...pyRoots,
          ...projectRoots.filter((r) => !from.startsWith(r))
        ] : pyRoots, tryMod = (moduleName, dir) => {
          let rel = moduleName.replace(/\./g, "/");
          for (let r of dir != null ? [dir] : roots) {
            let b = r ? posix.join(r, rel) : rel;
            if (set.has(`${b}.py`)) return `${b}.py`;
            if (set.has(`${b}/__init__.py`)) return `${b}/__init__.py`;
          }
          return null;
        };
        if (mod.startsWith(".")) {
          let dots = /^\.+/.exec(mod)[0].length, dir = posix.dirname(from);
          for (let i = 1; i < dots; i++) dir = posix.dirname(dir);
          dir === "." && (dir = "");
          let rest = mod.slice(dots);
          if (rest) {
            let r = tryMod(rest, dir);
            r && out.push(r);
          } else
            for (let n of names) {
              let r = tryMod(n, dir);
              r && out.push(r);
            }
          return { files: out, ext: null };
        }
        let found = tryMod(mod) || (names.length ? names.map((n) => tryMod(`${mod}.${n}`)).find(Boolean) : null);
        if (found) return { files: [found], ext: null };
        let sib = tryMod(mod, posix.dirname(from) === "." ? "" : posix.dirname(from));
        if (sib) return { files: [sib], ext: null };
        let top2 = mod.split(".")[0];
        return PY_STD.has(top2) ? { files: [], ext: null } : { files: [], ext: PY_ALIAS[top2] || top2 };
      }, goModules = [];
      for (let p of all) {
        if (!/(^|\/)go\.mod$/.test(p) || p.split("/").length > 6 || skipPath(p)) continue;
        let name2 = /^module\s+(\S+)/m.exec(read2(p) || "")?.[1];
        name2 && goModules.push({ name: name2, dir: posix.dirname(p) === "." ? "" : posix.dirname(p) });
      }
      goModules.sort((a, b) => b.name.length - a.name.length);
      let dirFiles = /* @__PURE__ */ new Map();
      for (let f of files)
        if (f.lang === "Go") {
          let d = posix.dirname(f.p);
          dirFiles.has(d) || dirFiles.set(d, []), dirFiles.get(d).push(f.p);
        }
      let goPackages = /* @__PURE__ */ new Map(), goCodes = /* @__PURE__ */ new Map(), goCodeOf = (p, text) => (goCodes.has(p) || goCodes.set(p, goCode(text ?? (files[idx.get(p)]._t || read2(p) || ""))), goCodes.get(p)), goPackage = (dir) => {
        if (goPackages.has(dir)) return goPackages.get(dir);
        let paths = dirFiles.get(dir) || [], notTests = paths.filter((p) => !p.endsWith("_test.go")), pkg = null, names = /* @__PURE__ */ new Map();
        for (let p of notTests) {
          let code2 = goCodeOf(p);
          pkg = pkg || /^package\s+(\w+)/m.exec(code2)?.[1] || null;
          for (let n of goDeclared(code2))
            names.has(n) || names.set(n, []), names.get(n).push(p);
        }
        let found = paths.length ? { pkg, names, standIn: notTests[0] || paths[0] } : null;
        return goPackages.set(dir, found), found;
      }, headers = null, headerByName = () => {
        if (headers) return headers;
        headers = /* @__PURE__ */ new Map();
        let seen = /* @__PURE__ */ new Map();
        for (let p of all)
          if (/\.(h|hh|hpp)$/.test(p) && !isVendored(p)) {
            let n = p.split("/").pop();
            seen.set(n, (seen.get(n) || 0) + 1), headers.set(n, p);
          }
        for (let [n, count] of seen) count > 1 && headers.delete(n);
        return headers;
      }, rustRoot = (p) => {
        let parts = p.split("/");
        for (let i = parts.length - 1; i > 0; i--) {
          let dir = parts.slice(0, i).join("/");
          if (set.has(`${dir}/lib.rs`) || set.has(`${dir}/main.rs`)) return dir;
        }
        return null;
      }, importsOf = (file, text) => {
        let imp = /* @__PURE__ */ new Set(), ext = /* @__PURE__ */ new Set();
        if (["TypeScript", "JavaScript", "Vue", "Svelte", "Astro"].includes(file.lang)) {
          let match;
          for (JS_RX.lastIndex = 0; match = JS_RX.exec(text); ) {
            let spec = match[1] || match[2] || match[3];
            if (!spec) continue;
            let resolved = resolveJs(file.p, spec);
            if (resolved) imp.add(resolved);
            else if (resolved === null && !spec.startsWith(".") && !spec.startsWith("/")) {
              if (spec.startsWith("node:") || NODE_BUILTIN.has(spec.split("/")[0])) continue;
              let pkg = spec.startsWith("@") ? spec.split("/").slice(0, 2).join("/") : spec.split("/")[0];
              pkg && !/^[$~#]/.test(pkg) && ext.add(pkg);
            }
          }
        } else if (file.lang === "Python") {
          let match;
          for (PY_RX.lastIndex = 0; match = PY_RX.exec(text); )
            if (match[1]) {
              let names = (match[2] || match[3] || "").split(/[,\s()]+/).filter((x) => x && x !== "*" && x !== "as"), resolved = resolvePy(file.p, match[1], names);
              resolved.files.forEach((x) => imp.add(x)), resolved.ext && ext.add(resolved.ext);
            } else if (match[4])
              for (let part2 of match[4].split(",")) {
                let mod = part2.trim().split(/\s+/)[0];
                if (!mod) continue;
                let r = resolvePy(file.p, mod, []);
                r.files.forEach((x) => imp.add(x)), r.ext && ext.add(r.ext);
              }
        } else if (file.lang === "Go") {
          let code2 = idx.has(file.p) ? goCodeOf(file.p, text) : goCode(text), ownPackage = goPackage(posix.dirname(file.p)), ownPkgName = /^package\s+(\w+)/m.exec(code2)?.[1], imports = [], match;
          for (GO_RX.lastIndex = 0; match = GO_RX.exec(text); )
            if (match[3]) imports.push([match[2], match[3]]);
            else
              for (let line of (match[1] || "").matchAll(GO_IMPORT_LINE))
                imports.push([line[1], line[2]]);
          let repoImports = [], locals = /* @__PURE__ */ new Set([ownPkgName]);
          for (let [alias, importPath] of imports) {
            let mod = goModules.find(
              (m) => importPath === m.name || importPath.startsWith(`${m.name}/`)
            );
            if (mod) {
              let dir = posix.join(mod.dir, importPath.slice(mod.name.length + 1)), imported = goPackage(dir === "" ? "." : dir);
              if (!imported) continue;
              repoImports.push({ imported, nameHere: alias || imported.pkg }), locals.add(alias || imported.pkg || "");
            } else {
              importPath.includes(".") && ext.add(importPath.split("/").slice(0, 3).join("/"));
              let lastPart = importPath.split("/").filter((part2) => !/^v\d+$/.test(part2)).pop() || "";
              locals.add(alias || lastPart.replace(/\.v\d+$/, "").replace(/^go-|-go$/g, ""));
            }
          }
          if (ownPackage && ownPkgName && ownPkgName === ownPackage.pkg) {
            for (let m of code2.matchAll(GO_LOCAL))
              m[2].split(",").forEach((n) => locals.add(n.trim()));
            for (let m of code2.matchAll(GO_NAME)) {
              let declaredIn = ownPackage.names.get(m[2]);
              declaredIn && !locals.has(m[2]) && !declaredIn.includes(file.p) && declaredIn.forEach((p) => imp.add(p));
            }
          }
          for (let { imported, nameHere } of repoImports) {
            let named = !1;
            if (nameHere && nameHere !== "_") {
              let uses = nameHere === "." ? new RegExp(`${GO_NOT_FIELD}([A-Z]\\w*)`, "g") : new RegExp(`${GO_NOT_FIELD}${nameHere}\\.([A-Z]\\w*)`, "g");
              for (let m of code2.matchAll(uses))
                for (let p of imported.names.get(m[2]) || [])
                  imp.add(p), named = !0;
            }
            named || imp.add(imported.standIn);
          }
        } else if (/^(C|C\+\+|Objective-C)$/.test(file.lang || "")) {
          let dir = posix.dirname(file.p);
          for (let m of text.matchAll(/^[ \t]*#[ \t]*include[ \t]+"([^"]+)"/gm)) {
            let near = posix.join(dir, m[1]), found = set.has(near) ? near : set.has(m[1]) ? m[1] : headerByName().get(m[1].split("/").pop());
            found && imp.add(found);
          }
        } else if (file.lang === "Rust") {
          let dir = posix.dirname(file.p), own3 = /(^|\/)(lib|main|mod)\.rs$/.test(file.p) || /\/src\/bin\/[^/]+\.rs$/.test(file.p) ? dir : file.p.replace(/\.rs$/, "");
          for (let m of text.matchAll(/^[ \t]*(?:pub(?:\([^)]*\))?[ \t]+)?mod[ \t]+(\w+)[ \t]*;/gm))
            for (let c of [`${own3}/${m[1]}.rs`, `${own3}/${m[1]}/mod.rs`]) set.has(c) && imp.add(c);
          let crate = rustRoot(file.p);
          if (crate)
            for (let m of text.matchAll(/\buse[ \t]+crate::(\w+)/g))
              for (let c of [`${crate}/${m[1]}.rs`, `${crate}/${m[1]}/mod.rs`])
                set.has(c) && imp.add(c);
        }
        return imp.delete(file.p), { imp, ext };
      };
      for (let file of files) {
        if (!file._t) continue;
        let { imp, ext } = importsOf(file, file._t);
        file.imp = [...imp].map((p) => idx.get(p)).filter((x) => x != null), file.ext = [...ext].slice(0, 30);
      }
      let inDeg = new Array(files.length).fill(0);
      files.forEach(
        (f) => f.imp.forEach((j) => {
          inDeg[j]++;
        })
      );
      let followed = { read: 0, of: 0 };
      if (of > files.length) {
        let rest = all.filter(
          (p) => !idx.has(p) && FOLLOWED.has(langOf(p)) && !skipPath(p) && !MADE_BY_TOOL.test(p)
        );
        followed.of = rest.length;
        let until = Date.now() + FOLLOW_MS, chars = 0;
        for (let p of rest) {
          if (chars > FOLLOW_CHARS || Date.now() > until) break;
          let text = read2(p);
          if (text != null) {
            chars += text.length, followed.read++;
            for (let target of importsOf({ p, lang: langOf(p) }, text).imp) {
              let j = idx.get(target);
              if (j == null) continue;
              inDeg[j]++;
              let file = files[j];
              file.more = (file.more || 0) + 1, file.by || (file.by = []), file.by.length < 24 && file.by.push(p);
            }
          }
        }
      }
      files.forEach((f, i) => {
        f.used = inDeg[i];
      });
      let sig = {
        npm: {},
        pip: [],
        pipDev: [],
        go: [],
        hex: [],
        gem: [],
        cargo: [],
        composer: [],
        env: [],
        dock: [],
        prisma: [],
        scripts: {},
        pkgName: "",
        bins: [],
        mains: []
      }, pipSeen = { run: /* @__PURE__ */ new Set(), dev: /* @__PURE__ */ new Set() };
      for (let file of files) {
        let name2 = file.p.split("/").pop(), depth = file.p.split("/").length;
        if (!(file.sub === "docs" || file.sub === "tests" || file.vendored)) {
          if (name2 === "package.json" && depth <= 4) {
            let j = jsonLoose(read2(file.p) || "");
            if (!j) continue;
            for (let [k, v] of Object.entries({
              ...j.dependencies || {},
              ...j.peerDependencies || {}
            }))
              sig.npm[k] = sig.npm[k] || { v: String(v), dev: !1, where: file.p };
            for (let [k, v] of Object.entries(j.devDependencies || {}))
              sig.npm[k] = sig.npm[k] || { v: String(v), dev: !0, where: file.p };
            depth === 1 && (sig.scripts = j.scripts || {}, sig.pkgName = j.name || "", sig.pkgDesc = j.description || "", j.main && sig.mains.push(String(j.main).replace(/^\.\//, "")), j.bin && sig.bins.push(
              ...(typeof j.bin == "string" ? [j.bin] : Object.values(j.bin)).map(
                (b) => String(b).replace(/^\.\//, "")
              )
            ));
          }
          if (/^requirements.*\.txt$/.test(name2))
            for (let l of (read2(file.p) || "").split(`
`)) {
              let m = /^\s*([A-Za-z0-9][\w.-]*)/.exec(l);
              m && !l.trim().startsWith("#") && !l.trim().startsWith("-") && (sig.pip.push(m[1].toLowerCase()), pipSeen[/dev|test|lint|docs?\b/i.test(name2) ? "dev" : "run"].add(m[1].toLowerCase()));
            }
          if (name2 === "pyproject.toml" || name2 === "Pipfile" || name2 === "setup.py") {
            let text = read2(file.p) || "";
            for (let arr of text.matchAll(
              /(dependencies|requires|install_requires|dev)\s*=\s*\[([\s\S]*?)\]/g
            ))
              for (let m of arr[2].matchAll(/["']([A-Za-z][\w.-]*)/g))
                m[1].length > 1 && (sig.pip.push(m[1].toLowerCase()), pipSeen[arr[1] === "dev" ? "dev" : "run"].add(m[1].toLowerCase()));
            let poetry = /\[tool\.poetry\.(?:dev-)?dependencies\]([\s\S]*?)(\n\[|$)/.exec(text)?.[1] || "";
            for (let m of poetry.matchAll(/^([A-Za-z][\w.-]*)\s*=/gm)) sig.pip.push(m[1].toLowerCase());
            let pipfile = /\[(?:dev-)?packages\]([\s\S]*?)(\n\[|$)/.exec(text)?.[1] || "";
            for (let m of pipfile.matchAll(/^([A-Za-z][\w.-]*)\s*=/gm))
              sig.pip.push(m[1].toLowerCase());
          }
          if (name2 === "Gemfile")
            for (let m of (read2(file.p) || "").matchAll(/^\s*gem\s+['"]([\w-]+)['"]/gm))
              sig.gem.push(m[1]);
          if (name2 === "Cargo.toml") {
            let t = read2(file.p) || "";
            for (let [, deps2] of t.matchAll(
              /(?:^|\n)[ \t]*\[(?:dev-)?dependencies\]([\s\S]*?)(?=\n[ \t]*\[|$)/g
            ))
              for (let m of deps2.matchAll(/^[ \t]*([\w-]+)[ \t]*=/gm)) sig.cargo.push(m[1]);
          }
          if (name2 === "composer.json") {
            let j = jsonLoose(read2(file.p) || "");
            sig.composer.push(...Object.keys(j?.require || {}));
          }
          if (/^\.env\.(example|sample|local\.example|template)$|^env\.example$/.test(name2))
            for (let m of (read2(file.p) || "").matchAll(/^\s*([A-Z][A-Z0-9_]+)\s*=/gm))
              sig.env.push(m[1]);
          if (/^(docker-)?compose.*\.ya?ml$/.test(name2))
            for (let m of (read2(file.p) || "").matchAll(/image:\s*["']?([\w.\-/]+)/g))
              sig.dock.push(m[1].split("/").pop());
          if (name2 === "Dockerfile")
            for (let m of (read2(file.p) || "").matchAll(/^FROM\s+([\w.\-/]+)/gm))
              sig.dock.push(m[1].split("/").pop());
          if (/\.prisma$/.test(name2))
            for (let m of (read2(file.p) || "").matchAll(/provider\s*=\s*"(\w+)"/g))
              sig.prisma.push(m[1]);
        }
      }
      let envSeen = new Set(sig.env);
      for (let f of files)
        if (f._t && f.sub !== "tests" && !f.vendored)
          for (let m of f._t.matchAll(
            /(?:process\.env\.|import\.meta\.env\.|os\.environ(?:\.get)?\(\s*["']|os\.getenv\(\s*["']|getenv\(\s*["'])([A-Z][A-Z0-9_]{2,})/g
          ))
            envSeen.add(m[1]);
      sig.env = [...envSeen].slice(0, 120), sig.pip = [...new Set(sig.pip)], sig.pipDev = sig.pip.filter((x) => pipSeen.dev.has(x) && !pipSeen.run.has(x));
      for (let p of all) {
        let manifest2 = /(?:^|\/)(go\.mod|mix\.exs)$/.exec(p)?.[1];
        if (!manifest2 || p.split("/").length > 4 || skipPath(p) || TESTY.test(p) || DOCSY.test(p) || ownCode.markVendored && isVendored(p, ownCode.main)) continue;
        let text = read2(p) || "";
        if (manifest2 === "go.mod")
          for (let m of text.matchAll(
            /^\s*(?:require\s+)?([\w.-]+\.[\w.-]+\/[\w.\-/]+)\s+v[^\n]*$/gm
          ))
            !/\/\/\s*indirect/.test(m[0]) && !/=>/.test(m[0]) && sig.go.push(m[1]);
        else for (let m of text.matchAll(/^[^#\n]*?\{:(\w+),\s*(?:"|\w+:)/gm)) sig.hex.push(m[1]);
      }
      sig.go = [...new Set(sig.go)], sig.hex = [...new Set(sig.hex)];
      let own2 = files.filter((f) => f.lang && f.layer !== "support" && !f.vendored), tiny = own2.length <= 8, deps = /* @__PURE__ */ new Set([
        ...Object.keys(sig.npm),
        ...sig.pip,
        ...sig.gem,
        ...sig.cargo,
        ...sig.composer,
        ...own2.flatMap((f) => f.ext)
      ]), goDeps = [...sig.go, ...own2.filter((f) => f.lang === "Go").flatMap((f) => f.ext)], anyDep = (list2) => list2.some((d) => deps.has(d) || goDeps.some((g) => g === d || g.startsWith(`${d}/`))), uiFiles = own2.filter((f) => f.layer === "ui"), uiOk = anyDep(UI_DEPS) || uiFiles.some((f) => /\.(jsx|tsx|vue|svelte|astro)$/.test(f.p)) || uiFiles.length >= 2 && uiFiles.length >= own2.length * 0.1 || // a one-page site: index.html at the top of a tiny project, or pages making up half of a small one
      tiny && uiFiles.some((f) => /^index\.html?$/i.test(f.p)) || own2.length <= 12 && uiFiles.length >= own2.length / 2;
      if (!uiOk)
        for (let f of uiFiles)
          /\.(html?|css|scss|sass|less)$/.test(f.p) ? [f.layer, f.sub] = ["support", "assets"] : f.layer = "logic";
      let serverFiles = own2.filter((f) => f.layer === "server"), doors = serverFiles.filter((f) => {
        if (/^(C|C\+\+|Rust|Zig)$/.test(f.lang)) return !1;
        let parts = segs(f.p);
        return parts.slice(0, -1).some((d) => DOOR_D.has(d)) || DOOR_NAME.test(parts[parts.length - 1]);
      }), START = /^(cmd\/[^/]+\/)?main\.go$|^(server|index|app|main)\.[cm]?[jt]s$|^(app|main|server)\.py$/, serves = own2.some((f) => f._t && SERVES.test(f._t) && (tiny || START.test(f.p))), commands = goDeps.some((g) => GO_COMMANDS.test(g)), answers = () => {
        let go2 = files.filter(
          (f) => f.lang === "Go" && f.sub !== "tests" && !f.vendored && !/(^|\/)scripts?\/|mock|fake|test|twirp|integration/i.test(f.p)
        ), n = go2.filter((f) => f._t && /\bhttp\.ResponseWriter\b/.test(f._t)).length;
        return n >= 3 && n >= go2.length * 0.01;
      }, serverOk = commands ? anyDep(GO_WEB) || serves || answers() || serverFiles.filter((f) => /^(internal\/)?server\//.test(f.p)).length >= 3 : anyDep(SERVER_DEPS) || serves || doors.length >= 2 || tiny && doors.length >= 1;
      if (!serverOk) for (let f of serverFiles) f.layer = "logic";
      for (let f of own2)
        f.layer === "data" && /\.py$/.test(f.p) && f.ext.some((e) => /^(torch|tensorflow|keras|jax|flax|mlx)$/.test(e)) && (f.layer = "logic");
      let ENTRY = /^(index\.html|src\/(main|index|app)\.[cm]?[jt]sx?|src\/app\/(page|layout)\.[jt]sx?|app\/(page|layout)\.[jt]sx?|pages\/(index|_app)\.[jt]sx?|src\/pages\/(index|_app)\.[jt]sx?|main\.py|app\.py|manage\.py|bot\.py|server\.[cm]?[jt]s|index\.[cm]?[jt]s|main\.go|cmd\/[^/]+\/main\.go|src\/main\.rs|src\/lib\.rs|src\/App\.(vue|svelte|[jt]sx?)|electron\/main\.[cm]?[jt]s|src\/routes\/\+page\.svelte|src\/[\w-]+\/__main__\.py|[\w-]+\/__main__\.py)$/, entries = new Set([...sig.mains, ...sig.bins].filter((p) => idx.has(p)));
      for (let f of files) ENTRY.test(f.p) && entries.add(f.p);
      let runBy = /* @__PURE__ */ new Map();
      for (let [key, s] of Object.entries(sig.scripts))
        for (let m of String(s).matchAll(/([\w./-]+\.(?:[cm]?[jt]s|py))/g)) {
          let p = m[1].replace(/^\.\//, "");
          idx.has(p) && (entries.has(p) || runBy.set(p, key), entries.add(p));
        }
      files.forEach((f) => {
        entries.has(f.p) && (f.entry = !0);
      });
      let readmeP = all.find((p) => /^readme(\.md|\.markdown|\.rst|\.txt)?$/i.test(p)), readme = readmeP ? (read2(readmeP) || "").slice(0, 7e3) : "", langs = {};
      for (let f of files)
        f.lang && f.sub !== "docs" && !f.vendored && (langs[f.lang] = (langs[f.lang] || 0) + f.lines);
      let LOOPS = /* @__PURE__ */ new Set(["TypeScript", "JavaScript", "Vue", "Svelte", "Astro", "Python"]), textAt = (i) => files[i]._t || "", onlyTypes = (i, names) => names.length > 0 && names.every(
        (n) => new RegExp(
          `\\bexport\\s+(?:declare\\s+)?(?:type|interface)\\s+${n.replace(/\$/g, "\\$&")}(?![\\w$])`
        ).test(textAt(i))
      ), runs = (i, j) => {
        let text = textAt(i);
        return files[i].lang === "Python" ? text = text.replace(
          /^([ \t]*)if[ \t]+(?:typing\.)?TYPE_CHECKING[ \t]*:[^\n]*\n(?:\1[ \t]+[^\n]*(?:\n|$)|[ \t]*\n)*/gm,
          `
`
        ) : text = text.replace(/\b(?:import|export)\s+type\s+[^'"]*?from\s*['"][^'"\n]+['"]/g, "").replace(/\bimport\s*\{([^}]*)\}\s*from\s*['"]([^'"\n]+)['"]/g, (whole, list2, spec) => {
          let names = list2.replace(/\/\*[\s\S]*?\*\/|\/\/[^\n]*/g, "").split(",").map((x) => x.trim()).filter((x) => x && !/^type\s/.test(x)).map((x) => x.split(/\s+as\s+/)[0]).filter((x) => /^[\w$]+$/.test(x)), at = idx.get(resolveJs(files[i].p, spec) || "");
          return !names.length || at === j && onlyTypes(j, names) ? "" : whole;
        }), importsOf(files[i], text).imp.has(files[j].p);
      }, cycles = [];
      files.forEach(
        (f, i) => f.imp.forEach((j) => {
          j <= i || !LOOPS.has(f.lang) || !LOOPS.has(files[j].lang) || files[j].imp.includes(i) && runs(i, j) && runs(j, i) && cycles.push([i, j]);
        })
      );
      let pick = /* @__PURE__ */ new Set();
      files.filter((f) => f.entry).slice(0, 5).forEach((f) => pick.add(f.p)), [...files].filter((f) => f.lang).sort((a, b) => b.used - a.used).slice(0, 5).forEach((f) => f.used > 1 && pick.add(f.p));
      for (let layer of ["server", "data", "ui", "logic"])
        [...files].filter((f) => f.layer === layer && f.lang && !/\.(css|scss|html)$/.test(f.p)).sort((a, b) => b.lines - a.lines).slice(0, 2).forEach((f) => pick.add(f.p));
      let heads = [...pick].slice(0, 14).map((p) => {
        let f = files[idx.get(p)];
        return { p, head: (f._t || "").split(`
`).slice(0, 70).join(`
`).slice(0, 3200) };
      }), ranked = rankEntries({
        files,
        idx,
        all,
        read: read2,
        name,
        declared,
        layersOk: { ui: uiOk, server: serverOk },
        partial: of > files.length
      }), top = ranked.entries[0]?.p;
      for (let [p, key] of runBy)
        p !== top && /^[\w:.-]{1,24}$/.test(key) && (files[idx.get(p)].runBy = key);
      let spots = behaviorSpots({ files, idx, sig, top, heads });
      for (let f of files) delete f._t;
      return {
        root,
        name,
        files,
        langs,
        sig,
        readme,
        readmeP,
        heads,
        ...spots.length ? { spots } : {},
        cycles,
        assets,
        assetBytes,
        totals: {
          files: files.length,
          lines: files.reduce((a, f) => a + (f.lang ? f.lines : 0), 0),
          code: files.filter((f) => f.lang).length
        },
        analyzedAt: Date.now(),
        v: 14,
        kind: ranked.kind,
        entries: ranked.entries,
        entryConf: ranked.entryConf,
        ...ranked.parts.length ? { parts: ranked.parts } : {},
        ...ranked.mainPart ? { mainPart: ranked.mainPart } : {},
        ...ranked.family.length ? { family: ranked.family } : {},
        readOf: of,
        // (a big project) how many files outside the sample had their imports followed, of how many there are
        ...followed.read ? { followed: followed.read, followedOf: followed.of } : {}
      };
    }
    var SPOT_KIND = {
      JavaScript: "js",
      TypeScript: "js",
      Python: "py",
      Go: "go",
      C: "c",
      "C++": "c"
    }, SPOT_IF = {
      js: /^\s*if\s*\(/,
      c: /^\s*if\s*\(/,
      go: /^\s*if\s/,
      py: /^\s*if\s/
    }, SPOT_DEFAULT = {
      js: /^\s*(?:(?:export\s+)?(?:const|let|var)\s+)?[\w$.]+\s*=\s*[\w$.]+\s*(?:\|\||\?\?)\s*(?:-?\d|true\b|false\b)/,
      py: /^\s*[\w.]+\s*=\s*[\w.]+\s+or\s+-?\d/
    }, JS_BEFORE_REGEX = new Set(
      "return typeof case do else in of new delete void throw yield await instanceof".split(" ")
    );
    function codeStarts(text, kind) {
      let starts = [!0], state = "code", quote = "", depth = 0, tpl = [], prev = "", word = "", cls = !1, n = text.length, i = 0;
      kind === "js" && text.startsWith("#!") && (state = "line");
      let line = (clean2) => starts.push(clean2);
      for (; i < n; i++) {
        let c = text[i], d = text[i + 1];
        if (c === `
`) {
          if (state === "line" && (state = "code"), state === "str" || state === "regex") break;
          line(
            state === "code" && !tpl.length && (kind !== "py" || depth === 0) && text[i - 1] !== "\\" && !(text[i - 1] === "\r" && text[i - 2] === "\\")
          ), kind === "js" && word && (prev = JS_BEFORE_REGEX.has(word) ? "(" : "a", word = "");
          continue;
        }
        if (state !== "line") {
          if (state === "block") {
            c === "*" && d === "/" && (state = "code", i++);
            continue;
          }
          if (state === "str" || state === "tpl" || state === "raw" || state === "triple") {
            if (c === "\\" && state !== "raw") {
              d === `
` && line(!1), i++;
              continue;
            }
            if (state === "triple") {
              text.startsWith(quote, i) && (state = "code", i += 2, prev = "a");
              continue;
            }
            if (state === "tpl" && c === "$" && d === "{") {
              tpl.push(0), state = "code", prev = "(", i++;
              continue;
            }
            c === quote && (state = "code", prev = "a");
            continue;
          }
          if (state === "regex") {
            c === "\\" ? i++ : c === "[" ? cls = !0 : c === "]" ? cls = !1 : c === "/" && !cls && (state = "code", prev = "a");
            continue;
          }
          if (/[\w$]/.test(c)) {
            word += c;
            continue;
          }
          if (word && (prev = kind === "js" && JS_BEFORE_REGEX.has(word) ? "(" : "a", word = ""), !/\s/.test(c)) {
            if (kind === "py") {
              if (c === "#") {
                state = "line";
                continue;
              }
              if (c === '"' || c === "'") {
                text.startsWith(c.repeat(3), i) ? (state = "triple", quote = c.repeat(3), i += 2) : (state = "str", quote = c);
                continue;
              }
              "([{".includes(c) ? depth++ : ")]}".includes(c) && (depth = Math.max(0, depth - 1));
              continue;
            }
            if (c === "/" && d === "/") {
              state = "line";
              continue;
            }
            if (c === "/" && d === "*") {
              state = "block", i++;
              continue;
            }
            if (c === '"' || c === "'") {
              if (kind === "c" && c === '"' && /R$/.test(text.slice(Math.max(0, i - 3), i))) break;
              state = "str", quote = c;
              continue;
            }
            if (c === "`") {
              if (kind === "js") state = "tpl", quote = "`";
              else if (kind === "go") state = "raw", quote = "`";
              else break;
              continue;
            }
            if (kind === "js") {
              if (c === "/" && (!prev || "(,=:[!&|?{};+-*%<>~^}".includes(prev))) {
                state = "regex", cls = !1;
                continue;
              }
              if (tpl.length) {
                if (c === "{") tpl[tpl.length - 1]++;
                else if (c === "}") {
                  if (tpl[tpl.length - 1] === 0) {
                    tpl.pop(), state = "tpl", quote = "`";
                    continue;
                  }
                  tpl[tpl.length - 1]--;
                }
              }
            }
            prev = c;
          }
        }
      }
      let total = text.split(`
`).length;
      for (; starts.length < total; ) starts.push(!1);
      return starts.slice(0, total);
    }
    function behaviorSpots({ files, idx, sig, top, heads }) {
      let roots = [top, ...sig.mains, ...sig.bins].filter((p) => p && idx.has(p)), depth = /* @__PURE__ */ new Map(), edge = roots.map((p) => idx.get(p));
      for (let i of edge) depth.set(i, 0);
      for (let d = 1; d <= 2 && edge.length; d++) {
        let next = [];
        for (let i of edge)
          for (let j of files[i].imp || [])
            depth.has(j) || (depth.set(j, d), next.push(j));
        edge = next;
      }
      let headLines = new Map(
        heads.map((h) => [h.p, h.head.split(`
`).length - (h.head.length >= 3200 ? 1 : 0)])
      ), chosen = [...depth.entries()].map(([i, d]) => ({ f: files[i], d })).filter(
        ({ f, d }) => f._t && SPOT_KIND[f.lang] && !/\.(jsx|tsx)$/.test(f.p) && !f.vendored && f.sub !== "tests" && f.sub !== "docs" && (d === 0 || f.layer !== "support") && !TESTY.test(f.p) && !DOCSY.test(f.p)
      ).sort((a, b) => a.d - b.d || b.f.used - a.f.used || b.f.lines - a.f.lines).slice(0, 6), out = [], budget = 24e3;
      for (let { f } of chosen) {
        let kind = SPOT_KIND[f.lang], lines = f._t.split(`
`), clean2 = codeStarts(f._t, kind), skip = headLines.get(f.p) || 0, found = [];
        for (let i = skip; i < lines.length; i++) {
          let t = lines[i];
          if (!clean2[i] || t.length > 160) continue;
          let cond = SPOT_IF[kind].test(t), fallback = SPOT_DEFAULT[kind]?.test(t);
          if (!cond && !fallback) continue;
          let near = lines.slice(i, i + 2).join(`
`), strong = /[^<>=-][<>]=?[^<>=]|typeof|isinstance/.test(t);
          if (cond && !strong && !/\b(?:return|throw|raise)\b/.test(near)) continue;
          let rows2 = [];
          for (let j = i; j < Math.min(lines.length, i + 7) && !(j > i && !clean2[j] && !/^\s*$/.test(lines[j]) || lines[j].length > 160); j++)
            rows2.push([j + 1, lines[j].replace(/\r$/, "")]);
          found.push({ at: i, weight: strong ? 2 : 1, rows: rows2 });
        }
        let keep2 = found.sort((a, b) => b.weight - a.weight || a.at - b.at).slice(0, 10).sort((a, b) => a.at - b.at), rows = [];
        for (let w of keep2)
          for (let r of w.rows) (!rows.length || rows[rows.length - 1][0] < r[0]) && rows.push(r);
        let size = rows.reduce((a, r) => a + r[1].length + 8, 0);
        !rows.length || size > budget || (budget -= size, out.push({ p: f.p, rows }));
      }
      return out;
    }
    var SEARCH_CODE = new RegExp(
      `\\.(${Object.keys(LANG).filter((ext) => !["HTML", "CSS"].includes(LANG[ext])).join("|")})$`,
      "i"
    ), SEARCH_NOISE = /(^|\/)(__tests__|tests?|spec|specs|e2e|evals?|fixtures?|__mocks__|mocks?|testing|examples?|docs?|stories|benchmarks?|dist[\w-]*|build|out|vendor|pyodide)(\/|$)|\.(test|spec|stories|d|min)\.[a-z]+$/i;
    function searchFiles(all, ws, read2) {
      let out = [];
      for (let item of all.filter((p) => SEARCH_CODE.test(p) && !SEARCH_NOISE.test(p)).slice(0, 12e3)) {
        let text = read2(item)?.toLowerCase();
        if (text == null || text.length > 2e4 && text.length / (text.split(`
`).length || 1) > 400) continue;
        let name = item.toLowerCase().split("/").pop(), score = 0, kinds = 0, first = -1, words = [];
        for (let w of ws) {
          let i = text.indexOf(w), hits2 = 0;
          for (; i >= 0 && hits2 < 25; )
            (first < 0 || i < first) && (first = i), hits2++, i = text.indexOf(w, i + w.length);
          hits2 && (kinds++, score += 1 + Math.log2(1 + hits2), words.push(w)), name.includes(w) && (score += 10);
        }
        kinds && out.push({ p: item, score: score * (1 + 0.35 * (kinds - 1)), at: first, words });
      }
      return out.sort((a, b) => b.score - a.score).slice(0, 30);
    }
    module.exports = {
      ANALYSIS_VERSION: 14,
      READS_IMPORTS: READS_IMPORTS2,
      analyzeFiles,
      // Also classify paths outside a map's sample, including files a pull request deletes.
      fileKind: (p) => {
        let lang = LANG[extOf(p)] || null, [layer, sub] = classify(p, lang);
        return { lang, layer, sub, asset: ASSET.test(p), lock: LOCK2.test(p) };
      },
      declaredEntries,
      entryCandidates,
      fetchFirst,
      gatherFiles,
      isVendored,
      pickFiles,
      searchFiles,
      skipName
    };
  }
});

// plugin/src/main.mjs
import fs6 from "node:fs";
import os3 from "node:os";
import path6 from "node:path";
import { fileURLToPath } from "node:url";

// plugin/src/store.mjs
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
var HOME = process.env.BENTO_HOME || path.join(os.homedir(), ".bento"), PROJECTS = path.join(HOME, "projects"), settle = () => {
  fs.mkdirSync(HOME, { recursive: !0, mode: 448 });
  try {
    process.chdir(HOME);
  } catch {
  }
  return HOME;
}, readJson = (file, or = null) => {
  try {
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch {
    return or;
  }
}, writeJson = (file, data) => {
  fs.mkdirSync(path.dirname(file), { recursive: !0, mode: 448 });
  let tmp = `${file}.${process.pid}.${crypto.randomBytes(3).toString("hex")}`;
  fs.writeFileSync(tmp, JSON.stringify(data), { mode: 384 }), fs.renameSync(tmp, file);
};
function rootOf(cwd) {
  let dir;
  try {
    dir = fs.realpathSync(cwd);
  } catch {
    return null;
  }
  let home = fs.realpathSync(os.homedir()), bad = (d) => d === home || d === path.dirname(home) || d === path.parse(d).root || d === os.tmpdir() || d === "/tmp" || d === "/private/tmp" || d.startsWith(`${home}${path.sep}.`) && !/worktrees?[\\/]/.test(d) || [
    "Desktop",
    "Documents",
    "Downloads",
    "Library",
    "Movies",
    "Music",
    "Pictures",
    "Projects",
    "Developer",
    "code",
    "dev",
    "src"
  ].some((n) => d === path.join(home, n)), at = dir;
  for (; !bad(at); ) {
    if (fs.existsSync(path.join(at, ".git"))) return at;
    let up2 = path.dirname(at);
    if (up2 === at) break;
    at = up2;
  }
  for (at = dir; !bad(at); ) {
    if ([
      "package.json",
      "pyproject.toml",
      "Cargo.toml",
      "go.mod",
      "requirements.txt",
      "index.html",
      "Gemfile",
      "composer.json",
      "pom.xml"
    ].some((f) => fs.existsSync(path.join(at, f))))
      return at;
    let up2 = path.dirname(at);
    if (up2 === at) break;
    at = up2;
  }
  return bad(dir) ? null : dir;
}
var idOf = (root) => `${path.basename(root).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 30) || "project"}-${crypto.createHash("sha256").update(root).digest("hex").slice(0, 8)}`, folderOf = (id) => {
  if (!/^[a-z0-9-]{6,60}$/.test(id)) throw new Error("No such project.");
  return path.join(PROJECTS, id);
};
function nameOf(root) {
  let own2 = path.basename(root);
  try {
    let m = /^gitdir:\s*(.+?)[\\/]\.git[\\/]worktrees[\\/]/.exec(
      fs.readFileSync(path.join(root, ".git"), "utf8")
    ), main = m && path.basename(m[1]);
    if (main && main !== own2) return { name: main, copy: own2 };
  } catch {
  }
  return { name: own2 };
}
function touch(root, more = {}) {
  let id = idOf(root), file = path.join(folderOf(id), "project.json"), now = { ...readJson(file, { id, root, since: Date.now() }), ...nameOf(root), ...more, at: Date.now() };
  return writeJson(file, now), now;
}
var project = (id) => readJson(path.join(folderOf(id), "project.json"));
function projects() {
  let ids = [];
  try {
    ids = fs.readdirSync(PROJECTS);
  } catch {
  }
  return ids.map((id) => {
    try {
      return project(id);
    } catch {
      return null;
    }
  }).filter((p) => p?.root && fs.existsSync(p.root)).sort((a, b) => b.at - a.at);
}
function forget(id) {
  fs.rmSync(folderOf(id), { recursive: !0, force: !0 });
}
var turnsDir = (id) => path.join(folderOf(id), "turns"), turnIds = (id) => {
  try {
    return fs.readdirSync(turnsDir(id)).map((f) => /^(\d+)\.json$/.exec(f)?.[1]).filter(Boolean).map(Number).sort((a, b) => a - b);
  } catch {
    return [];
  }
}, turn = (id, n) => readJson(path.join(turnsDir(id), `${Number(n)}.json`)), saveTurn = (id, t) => writeJson(path.join(turnsDir(id), `${t.n}.json`), t), nextTurn = (id) => (turnIds(id).at(-1) || 0) + 1, KEEP = 60;
function prune(id) {
  let ids = turnIds(id);
  for (let n of ids.slice(0, -KEEP))
    fs.rmSync(path.join(turnsDir(id), `${n}.json`), { force: !0 });
  return ids.length > KEEP;
}
var openFile = (id, session) => path.join(
  folderOf(id),
  "open",
  `${String(session || "x").replace(/[^\w-]/g, "").slice(0, 60) || "x"}.json`
), openTurn = (id, session, data) => writeJson(openFile(id, session), data), takeOpen = (id, session) => {
  let f = openFile(id, session), mine = `${f}.${process.pid}.taken`;
  try {
    fs.renameSync(f, mine);
  } catch {
    return null;
  }
  let d = readJson(mine);
  return fs.rmSync(mine, { force: !0 }), d;
}, justDone = (id, session) => turnIds(id).slice(-4).reverse().map((n) => turn(id, n)).find((t) => t?.kind === "turn" && t.session === session && Date.now() - t.at < 2e4) || null;
function ask(id, session, prompt) {
  let o = peekOpen(id, session);
  o && !o.prompt && openTurn(id, session, { ...o, prompt: String(prompt).replace(/\s+/g, " ").slice(0, 600) });
}
function shared(id, session, since) {
  let dir = path.join(folderOf(id), "open"), me = path.basename(openFile(id, session));
  try {
    if (fs.readdirSync(dir).some(
      (f) => f !== me && !/^(mcp|cli)\.json$/.test(f) && ((d) => d?.tree && Date.now() - (d.seen || d.at) < 30 * 6e4)(
        readJson(path.join(dir, f))
      )
    ))
      return !0;
  } catch {
  }
  return turnIds(id).slice(-6).some(
    (n) => ((t) => n > 0 && t && t.kind === "turn" && t.session && t.session !== session && !/^(mcp|cli)$/.test(t.session) && t.at > since)(turn(id, n))
  );
}
var dropTurn = (id, n) => fs.rmSync(path.join(turnsDir(id), `${Number(n)}.json`), { force: !0 });
function newestOpen(id) {
  let dir = path.join(folderOf(id), "open");
  try {
    return fs.readdirSync(dir).filter((f) => !/^(mcp|cli)\.json$/.test(f)).map((f) => readJson(path.join(dir, f))).filter((d) => d?.tree && Date.now() - d.at < 12 * 36e5).sort((a, b) => b.at - a.at)[0] || null;
  } catch {
    return null;
  }
}
var peekOpen = (id, session) => readJson(openFile(id, session));

// plugin/src/work.mjs
import { execFile as execFile2 } from "node:child_process";
import fs3 from "node:fs";
import path3 from "node:path";

// plugin/src/snap.mjs
import { execFile, execFileSync } from "node:child_process";
import fs2 from "node:fs";
import path2 from "node:path";
var NEVER = `# what Bento never remembers
.env
.env.*
!.env.example
!.env.sample
*.pem
*.key
*.p12
*.pfx
*.keystore
id_rsa*
id_ed25519*
credentials*.json
service-account*.json
.netrc
.npmrc
.aws/
.ssh/
node_modules/
bower_components/
.venv/
venv/
__pycache__/
.next/
.nuxt/
.svelte-kit/
.turbo/
.cache/
.parcel-cache/
.gradle/
.idea/
Pods/
DerivedData/
target/debug/
target/release/
coverage/
*.png
*.jpg
*.jpeg
*.gif
*.webp
*.avif
*.ico
*.icns
*.mp4
*.mov
*.webm
*.mp3
*.wav
*.m4a
*.ogg
*.pdf
*.zip
*.gz
*.tgz
*.7z
*.dmg
*.exe
*.dll
*.dylib
*.so
*.o
*.a
*.class
*.jar
*.wasm
*.woff
*.woff2
*.ttf
*.otf
*.psd
*.sketch
*.fig
*.blend
*.glb
*.sqlite
*.sqlite3
*.db
*.parquet
*.safetensors
*.onnx
*.gguf
*.pt
*.bin
`, NUL = "/dev/null", gitDir = (id) => path2.join(folderOf(id), "git"), env = () => ({
  PATH: process.env.PATH,
  HOME: process.env.HOME,
  USERPROFILE: process.env.USERPROFILE,
  SystemRoot: process.env.SystemRoot,
  TMPDIR: process.env.TMPDIR,
  TEMP: process.env.TEMP,
  LC_ALL: "C",
  GIT_CONFIG_NOSYSTEM: "1",
  GIT_CONFIG_GLOBAL: NUL,
  GIT_TERMINAL_PROMPT: "0",
  GIT_AUTHOR_NAME: "bento",
  GIT_AUTHOR_EMAIL: "bento@localhost",
  GIT_COMMITTER_NAME: "bento",
  GIT_COMMITTER_EMAIL: "bento@localhost"
}), base = (id, root) => [
  `--git-dir=${gitDir(id)}`,
  ...root ? [`--work-tree=${root}`] : [],
  "-c",
  `core.hooksPath=${NUL}`,
  "-c",
  "core.autocrlf=false",
  "-c",
  "core.safecrlf=false",
  "-c",
  "core.fsmonitor=false",
  "-c",
  "core.quotepath=false",
  "-c",
  "gc.auto=0",
  "-c",
  "advice.addEmbeddedRepo=false",
  "-c",
  "core.bigFileThreshold=1m"
], git = (id, root, args, { ms = 6e4, input } = {}) => new Promise((resolve, reject) => {
  let child = execFile(
    "git",
    [...base(id, root), ...args],
    {
      // (never wherever Bento was started: that folder may be gone by now)
      cwd: root || folderOf(id),
      env: env(),
      timeout: ms,
      maxBuffer: 100663296,
      windowsHide: !0
    },
    (e, out, err) => e ? reject(
      Object.assign(new Error(String(err || e.message).split(`
`)[0]), {
        killed: e.killed
      })
    ) : resolve(out)
  );
  child.stdin.on("error", () => {
  }), child.stdin.end(input || "");
}), hasGit = () => {
  try {
    return process.platform === "darwin" && execFileSync("/usr/bin/which", ["git"], { encoding: "utf8", timeout: 4e3 }).trim() === "/usr/bin/git" && execFileSync("/usr/bin/xcode-select", ["-p"], { stdio: "ignore", timeout: 4e3 }), execFileSync("git", ["--version"], { stdio: "ignore", timeout: 4e3 }), !0;
  } catch {
    return !1;
  }
}, made = (id) => fs2.existsSync(path2.join(gitDir(id), "HEAD")), started = (id) => fs2.existsSync(path2.join(gitDir(id), "index")), looking = (id) => fs2.existsSync(path2.join(folderOf(id), "busy"));
async function start(id, root) {
  made(id) || (fs2.mkdirSync(gitDir(id), { recursive: !0, mode: 448 }), await git(id, null, ["init", "-q", "--bare"]));
  let own2 = "";
  try {
    own2 = fs2.readFileSync(path2.join(root, ".git", "info", "exclude"), "utf8");
  } catch {
  }
  fs2.mkdirSync(path2.join(gitDir(id), "info"), { recursive: !0 }), fs2.writeFileSync(path2.join(gitDir(id), "info", "exclude"), `${own2}
${NEVER}`);
}
var nap = (ms) => new Promise((r) => setTimeout(r, ms));
async function alone(id, fn) {
  let lock = path2.join(folderOf(id), "busy");
  fs2.mkdirSync(folderOf(id), { recursive: !0, mode: 448 });
  for (let i = 0; ; i++)
    try {
      fs2.closeSync(fs2.openSync(lock, "wx"));
      break;
    } catch (e) {
      if (
        /** @type {any} */
        e.code !== "EEXIST"
      ) throw e;
      try {
        Date.now() - fs2.statSync(lock).mtimeMs > 9e4 && (fs2.rmSync(lock, { force: !0 }), fs2.rmSync(path2.join(gitDir(id), "index.lock"), { force: !0 }));
      } catch {
      }
      if (i > 600) throw new Error("Bento is busy with this project. Try again in a moment.");
      await nap(40);
    }
  try {
    return await fn();
  } finally {
    fs2.rmSync(lock, { force: !0 });
  }
}
var snapshot = (id, root, { ms = 6e4 } = {}) => alone(id, async () => (await start(id, root), fs2.rmSync(path2.join(gitDir(id), "index.lock"), { force: !0 }), await git(id, root, ["add", "-A", "--ignore-errors", "."], { ms }).catch((e) => {
  if (e.killed || /index\.lock/.test(e.message)) throw e;
}), (await git(id, root, ["write-tree"])).trim())), keep = async (id, name, tree) => {
  let c = (await git(id, null, ["commit-tree", tree, "-m", name])).trim();
  await git(id, null, ["update-ref", `refs/bento/${name}`, c]);
};
async function tidy(id, names) {
  let live = new Set(names), refs = (await git(id, null, ["for-each-ref", "--format=%(refname)", "refs/bento"])).split(`
`).filter(Boolean);
  for (let r of refs)
    live.has(r.replace("refs/bento/", "")) || await git(id, null, ["update-ref", "-d", r]);
  await git(id, null, ["gc", "-q", "--prune=1.day.ago"], { ms: 12e4 }).catch(() => {
  });
}
async function filesAt(id, list2) {
  if (!list2.length) return [];
  let out = await new Promise((resolve, reject) => {
    let child = execFile(
      "git",
      [...base(id), "cat-file", "--batch"],
      {
        cwd: folderOf(id),
        env: env(),
        timeout: 3e4,
        maxBuffer: 100663296,
        encoding: "buffer",
        windowsHide: !0
      },
      (e, o) => e ? reject(e) : resolve(o)
    );
    child.stdin.on("error", () => {
    }), child.stdin.end(list2.map(([t, p]) => `${t}:${p}
`).join(""));
  }), texts = [], at = 0;
  for (let i = 0; i < list2.length; i++) {
    let nl = out.indexOf(10, at), head = out.toString("utf8", at, nl), size = / blob (\d+)$/.exec(head)?.[1];
    if (at = nl + 1, size == null) texts.push(null);
    else {
      let b = out.subarray(at, at + Number(size));
      texts.push(b.includes(0) ? null : b.toString("utf8")), at += Number(size) + 1;
    }
  }
  return texts;
}
var listAt = async (id, tree) => (await git(id, null, ["ls-tree", "-r", "-z", "--name-only", tree])).split("\0").filter(Boolean);
async function diff(id, a, b) {
  return a === b ? [] : parseDiff(
    await git(id, null, [
      "diff-tree",
      "-r",
      "-p",
      "-M",
      "-U3",
      "--no-ext-diff",
      "--no-textconv",
      "--no-color",
      "--full-index",
      a,
      b
    ])
  );
}
function parseDiff(out) {
  let files = [], f = null, h = null, oldLine = 0, newLine = 0;
  for (let line of out.split(`
`))
    if (line.startsWith("diff --git ")) {
      let m = /^diff --git "?a\/(.*?)"? "?b\/(.*?)"?$/.exec(line);
      f = { p: m ? m[2] : "", status: "edited", binary: !1, hunks: [], plus: 0, minus: 0 }, h = null, files.push(f);
    } else if (f) {
      if (!h && line.startsWith("new file")) f.status = "added";
      else if (!h && line.startsWith("deleted file")) f.status = "gone";
      else if (!h && line.startsWith("rename from "))
        f.status = "moved", f.from = line.slice(12);
      else if (!h && line.startsWith("rename to ")) f.p = line.slice(10);
      else if (!h && line.startsWith("Binary files")) f.binary = !0;
      else if (!h && line.startsWith("+++ b/")) f.p = line.slice(6).replace(/\t$/, "");
      else if (!h && line.startsWith("--- a/") && f.status === "gone")
        f.p = line.slice(6).replace(/\t$/, "");
      else if (line.startsWith("@@ ")) {
        let m = /^@@ -(\d+)(?:,\d+)? \+(\d+)/.exec(line);
        oldLine = +m[1], newLine = +m[2], h = { oldAt: oldLine, newAt: newLine, rows: [] }, f.hunks.push(h);
      } else if (h && (line[0] === "+" || line[0] === "-" || line[0] === " ")) {
        let t = line[0], s = line.slice(1);
        t === "+" ? (h.rows.push({ t, s, b: newLine++ }), f.plus++) : t === "-" ? (h.rows.push({ t, s, a: oldLine++ }), f.minus++) : h.rows.push({ t, s, a: oldLine++, b: newLine++ });
      }
    } else continue;
  return files;
}

// plugin/src/symbols.mjs
var EXT = {
  js: "js",
  jsx: "js",
  mjs: "js",
  cjs: "js",
  ts: "js",
  tsx: "js",
  mts: "js",
  cts: "js",
  vue: "js",
  svelte: "js",
  astro: "js",
  py: "py",
  rb: "rb",
  ex: "rb",
  exs: "rb",
  go: "go",
  rs: "rs",
  java: "java",
  kt: "java",
  cs: "java",
  swift: "java",
  dart: "java",
  scala: "java",
  php: "java",
  c: "c",
  h: "c",
  cc: "c",
  cpp: "c",
  cxx: "c",
  hpp: "c",
  m: "c",
  zig: "rs"
}, family = (p) => EXT[(/\.([a-z]+)$/i.exec(p)?.[1] || "").toLowerCase()] || null;
function mask(text, fam, keepStrings = !1) {
  let out = text.split(""), hash = fam === "py" || fam === "rb", blank = (a, b) => {
    for (let i2 = a; i2 < b && i2 < out.length; i2++) out[i2] !== `
` && (out[i2] = " ");
  }, n = text.length, i = 0, back = [], depth = 0, template = (from) => {
    let j = from;
    for (; j < n; )
      if (text[j] === "\\") j += 2;
      else {
        if (text[j] === "`") return { end: j + 1, open: !1 };
        if (text[j] === "$" && text[j + 1] === "{") return { end: j + 2, open: !0 };
        j++;
      }
    return { end: n, open: !1 };
  }, last = "";
  for (; i < n; ) {
    let c = text[i], two = text.substr(i, 2);
    if (hash ? c === "#" : two === "//") {
      let j = text.indexOf(`
`, i);
      j < 0 && (j = n), blank(i, j), i = j;
    } else if (!hash && two === "/*") {
      let j = text.indexOf("*/", i + 2);
      j = j < 0 ? n : j + 2, blank(i, j), i = j;
    } else if (hash && (text.substr(i, 3) === '"""' || text.substr(i, 3) === "'''")) {
      let j = text.indexOf(text.substr(i, 3), i + 3);
      j = j < 0 ? n : j + 3, (!keepStrings || /(?:^|\n)[ \t]*[rRbBfFuU]?$/.test(text.slice(Math.max(0, i - 80), i))) && blank(i, j), i = j, last = '"';
    } else if (c === "`" && fam !== "py" && fam !== "c" && fam !== "rs") {
      let t = template(i + 1);
      keepStrings || blank(i + 1, t.open ? t.end - 2 : t.end - 1), t.open && (blank(t.end - 2, t.end), back.push(depth)), i = t.end, last = "`";
    } else if (c === '"' || c === "'" && fam !== "rs") {
      let j = i + 1;
      for (; j < n && text[j] !== c && text[j] !== `
`; ) j += text[j] === "\\" ? 2 : 1;
      text[j] === c ? (keepStrings || blank(i + 1, j), i = j + 1) : i++, last = '"';
    } else if (fam === "js" && c === "/" && (/^[=(,:!&|?{};[+\-*%<>~^]?$/.test(last) || /\b(?:return|typeof|case|in|of|do|else|void|await|yield)\s*$/.test(
      text.slice(Math.max(0, i - 12), i)
    )) && text[i + 1] !== ">") {
      let j = i + 1, set = !1;
      for (; j < n && text[j] !== `
` && (set || text[j] !== "/"); )
        text[j] === "\\" ? j++ : text[j] === "[" ? set = !0 : text[j] === "]" && (set = !1), j++;
      text[j] === "/" ? (blank(i + 1, j), i = j + 1) : i++, last = "/";
    } else {
      if (c === "{" && depth++, c === "}") {
        if (back.length && back[back.length - 1] === depth) {
          back.pop();
          let t = template(i + 1);
          blank(i, i + 1), keepStrings || blank(i + 1, t.open ? t.end - 2 : t.end - 1), t.open && (blank(t.end - 2, t.end), back.push(depth)), i = t.end, last = "`";
          continue;
        }
        depth--;
      }
      /\s/.test(c) || (last = c), i++;
    }
  }
  return out.join("");
}
var NOT = /^(if|for|while|switch|catch|return|function|else|do|try|with|new|await|typeof|throw|case|super|match|loop|sizeof|using|lock|when|guard|defer|elif|except|and|or|not|in|is|as|assert|del|yield|lambda|import|from|print)$/, RULES = {
  js: [
    [/^(\s*)(?:export\s+)?(?:default\s+)?(?:async\s+)?function\s*\*?\s*([\w$]+)/, "function"],
    [/^(\s*)(?:export\s+)?(?:default\s+)?(?:abstract\s+)?class\s+([\w$]+)/, "class"],
    [/^(\s*)(?:export\s+)?(?:declare\s+)?(?:interface|type|enum)\s+([\w$]+)/, "type"],
    [
      /^(\s*)(?:export\s+)?(?:const|let|var)\s+([\w$]+)\s*(?::[^=]+)?=\s*(?=.*(?:=>|\bfunction\b))/,
      "function"
    ],
    [/^(\s*)(?:export\s+)?(?:const|let|var)\s+([\w$]+)\s*(?::[^=]+)?=/, "value"],
    [
      /^()(?:[\w$]+\.)+([\w$]+)\s*=\s*(?:[\w$.]+\s*=\s*)*(?=(?:async\s+)?(?:function\b|\([^)]*\)\s*=>|[\w$]+\s*=>|\([^)]*$))/,
      "function"
    ],
    [/^()(?:module\.)?(exports)\s*=\s*\{\s*$/, "value"],
    [
      /^(\s+)(?:(?:public|private|protected|static|async|readonly|override|get|set)\s+)*(?:\*\s*)?(#?[\w$]+)\s*(?:<[^>(]*>)?\([^;]*$/,
      "method",
      /\{\s*$|\)\s*(?::[^{;]+)?\{/
    ]
  ],
  py: [
    [/^(\s*)(?:async\s+)?def\s+(\w+)/, "function"],
    [/^(\s*)class\s+(\w+)/, "class"],
    [/^()([A-Za-z_]\w*)\s*(?::[^=]+)?=(?!=)/, "value"]
  ],
  rb: [
    [/^(\s*)(?:def|defp|defmacro)\s+(?:self\.)?([\w?!]+)/, "function"],
    [/^(\s*)(?:class|module|defmodule)\s+([\w.:]+)/, "class"]
  ],
  go: [
    [/^()func\s+(?:\([^)]*\)\s*)?(\w+)/, "function"],
    [/^()type\s+(\w+)/, "type"],
    [/^()(?:var|const)\s+(\w+)/, "value"]
  ],
  rs: [
    [
      /^(\s*)(?:pub(?:\([^)]*\))?\s+)?(?:async\s+|const\s+|unsafe\s+|inline\s+|export\s+)*fn\s+(\w+)/,
      "function"
    ],
    [/^(\s*)(?:pub(?:\([^)]*\))?\s+)?(?:struct|enum|trait|type|mod)\s+(\w+)/, "type"],
    [/^(\s*)impl(?:<[^>]*>)?\s+(?:[\w:<>, ]+\s+for\s+)?(\w+)/, "class"],
    [/^()(?:pub(?:\([^)]*\))?\s+)?(?:const|static|var)\s+(\w+)/, "value"]
  ],
  java: [
    [
      /^(\s*)(?:[\w@()]+\s+)*(?:class|interface|enum|struct|object|extension|protocol|trait|record|mixin)\s+(\w+)/,
      "class"
    ],
    [
      /^(\s*)(?:[\w@]+\s+)*(?:fun|func|function|def)\s+(?:<[^>]*>\s*)?(?:[\w<>?.]+\.)?(\w+)/,
      "function"
    ],
    [
      /^(\s*)(?:(?:public|private|protected|internal|static|final|abstract|override|async|virtual|sealed|synchronized|suspend|external)\s+)+[\w<>[\],.? ]+\s+(\w+)\s*\(/,
      "function"
    ],
    [
      /^(\s*)(?:(?:public|private|protected|internal|static|final|const|readonly)\s+)+(?:[\w<>[\],.?]+\s+)?(\w+)\s*(?::[^=]+)?=/,
      "value"
    ],
    [
      /^()(?:[A-Z][\w<>?]*|void|int|double|bool|String|Future<[^>]*>)\s+(\w+)\s*\([^;]*$/,
      "function"
    ]
  ],
  c: [
    [
      /^()(?!return|else|typedef|#)(?:[\w*&:<>,]+\s+)+[*&]*((?:\w+::)?~?\w+)\s*\([^;]*$/,
      "function"
    ],
    [/^(\s*)(?:typedef\s+)?(?:struct|enum|union|class|namespace)\s+(\w+)[^;]*$/, "class"],
    [/^()#define\s+(\w+)/, "value"]
  ]
};
function symbols(text, p) {
  let fam = family(p);
  if (!fam || text.length > 15e5) return [];
  let m = mask(text, fam).split(`
`), raw = text.split(`
`), found = [], indentOf = (s) => /^\s*/.exec(s)[0].replace(/\t/g, "    ").length, end = (at) => {
    let base2 = indentOf(m[at]);
    if (fam === "py" || fam === "rb") {
      let depth2 = 0, last = at;
      for (let i = at; i < m.length; i++) {
        if (i > at && depth2 <= 0 && m[i].trim() && indentOf(m[i]) <= base2 && !/^\s*[)\]}]/.test(m[i])) {
          fam === "rb" && /^\s*end\b/.test(m[i]) && (last = i);
          break;
        }
        for (let c of m[i])
          "([{".includes(c) ? depth2++ : ")]}".includes(c) && depth2--;
        m[i].trim() && (last = i);
      }
      return last;
    }
    let depth = 0, opened = !1;
    for (let i = at; i < m.length; i++) {
      if (depth === 0 && !opened && /[\w$]<\s*$/.test(m[i])) {
        let j2 = i + 1;
        for (; j2 < m.length && j2 - i < 60 && (!m[j2].trim() || indentOf(m[j2]) > base2); ) j2++;
        /^\s*>/.test(m[j2] || "") && (i = j2);
      }
      for (let c of m[i])
        "([{".includes(c) ? (depth++, opened = !0) : ")]}".includes(c) && depth--;
      if (depth < 0) return Math.max(at, i - 1);
      if (depth > 0) continue;
      if (/;\s*$/.test(m[i]) || opened && /\}\s*[;,]?\s*$/.test(m[i])) return i;
      let j = i + 1;
      for (; j < m.length && !m[j].trim(); ) j++;
      if (j >= m.length) return i;
      if (!/^\s*(?:[{.?:&|+*)\]]|=>|=|where\b|extends\b|implements\b|throws\b)/.test(m[j]) && !(/(?:=>|[=(,&|+?:])\s*$/.test(m[i]) && indentOf(m[j]) > base2))
        return i;
    }
    return m.length - 1;
  }, opensLater = (i) => {
    if (!/\(\s*$/.test(m[i])) return !1;
    let j = i + 1;
    for (; j < m.length && j - i < 60 && (!m[j].trim() || indentOf(m[j]) > indentOf(m[i])); ) j++;
    return /^\s*\)\s*(?::.*)?\{\s*$/.test(m[j] || "");
  }, inClass = (i) => {
    for (let k = found.length - 1; k >= 0; k--) {
      let s = found[k];
      if (s.end - 1 >= i && s.start - 1 < i) return s;
    }
    return null;
  };
  for (let i = 0; i < m.length; i++) {
    let line = m[i];
    if (line.trim())
      for (let [rx, kind, also] of RULES[fam]) {
        let hit = rx.exec(line);
        if (!hit || NOT.test(hit[2]) || also && !also.test(line) && !opensLater(i)) continue;
        let home = inClass(i), holds = home?.kind === "value" && home.end - home.start > 6 && fam === "js";
        if (home && home.kind !== "class" && !(holds && kind === "method") && (kind !== "function" || home.end - home.start < 120) || kind === "method" && home?.kind !== "class" && !holds || kind === "value" && (home || hit[1].length && fam === "js")) break;
        let stop = end(i);
        if (!home && hit[1].length && fam === "js" && stop - i < 4) break;
        let sig = kind === "function" || kind === "method" ? m.slice(i, Math.min(stop + 1, i + 240)).join(" ").replace(/\s+/g, " ") : "", name = hit[2];
        found.push({
          id: home ? `${home.name}.${name}` : name,
          name,
          kind: kind === "method" ? "function" : kind,
          start: i + 1,
          end: stop + 1,
          sig: sig && params(sig, name),
          in: home?.kind === "class" || kind === "method" && holds ? home.name : fam === "go" && /^\s*func\s*\(/.test(line) ? "method" : ""
        });
        break;
      }
  }
  let seen = /* @__PURE__ */ new Map();
  for (let s of found) {
    let n = (seen.get(s.id) || 0) + 1;
    seen.set(s.id, n), n > 1 && (s.id += `#${n}`);
  }
  return found;
}
function params(sig, name) {
  let at = sig.indexOf(name), i = sig.indexOf("(", at), arrow = /=\s*(?:async\s+)?([\w$]+)\s*=>/.exec(sig.slice(at));
  if (arrow && (i < 0 || at + arrow.index < i)) return arrow[1];
  if (/^[\w$]+\s*(?::[^=]+)?=\s*(?!(?:async|function)\b)(?:await\s+)?[\w$.]+\s*(?:<[^(]*>)?\(/.test(
    sig.slice(at)
  ) || i < 0) return "";
  let depth = 0, from = i + 1;
  for (; i < sig.length; i++)
    if ("([{<".includes(sig[i]) && !(sig[i] === "<" && sig[i + 1] === "=") ? depth++ : ")]}>".includes(sig[i]) && !/[=-]/.test(sig[i] === ">" ? sig[i - 1] : "") && depth--, !depth) return sig.slice(from, i).trim();
  return "";
}
function paramNames(sig, p = "") {
  let kindFirst = /\.(?:java|cs|php|dart|c|cc|cpp|cxx|h|hpp|m|mm|groovy)$/i.test(p), out = [], depth = 0, cur = "", before = "";
  for (let c of `${sig},`)
    if ("([{<".includes(c) && depth++, ")]}>".includes(c) && !(c === ">" && /[=-]/.test(before)) && depth--, before = c, c === "," && depth === 0) {
      let t = cur.replace(/=(?!>).*$/s, "").replace(/^\s*(?:\.\.\.|this\b.*|mut\s+)/, "").replace(
        /^\s*(?:@[\w.]+(?:\([^)]*\))?\s+)*(?:(?:public|private|protected|internal|readonly|override)\s+(?=[\w$[{]))+/,
        ""
      ).replace(
        /\.(?:kts?|scala|swift)$/.test(p) ? /^\s*(?:(?:vararg|val|var|_)\s+(?=\w))+/ : /^$/,
        ""
      ).trim(), name = t.startsWith("{") || t.startsWith("[") ? t.replace(/:\s*[\w<>[\]| ]+$/, "") : kindFirst ? /([\w$]+)\s*(?:\[[^\]]*\]\s*)*$/.exec(t)?.[1] : /[\w$]+/.exec(t)?.[0];
      name && !/^(self|cls)$/.test(name) && out.push(name), cur = "";
    } else cur += c;
  return out;
}

// plugin/src/change.mjs
var TEST = /(^|\/)(__tests__|tests?|test-d|testutils?|specs?|e2e|cypress|__mocks__|fixtures?|testdata)\/|[._-](test|spec|e2e|stories)\.[a-z]+$|(^|\/)tests?\.[a-z]+$|(^|\/)scripts\/(?:smoke|test|check|bench)[-_.]|(^|\/)(test_[^/]*|conftest)\.py$|_test\.(go|py|rb|exs)$/i, DOCS = /\.(md|mdx|rst|txt|adoc)$|(^|\/)(docs?|LICENSE|CHANGELOG|AUTHORS)(\/|$)/i, LOCK = /(^|\/)([\w.-]*-lock\.json|yarn\.lock|pnpm-lock\.yaml|bun\.lockb?|poetry\.lock|uv\.lock|Cargo\.lock|Gemfile\.lock|composer\.lock|go\.sum|Podfile\.lock)$/, MADE = /(^|\/)(dist|build|out|vendor|third_party|generated|__generated__|\.next)\/|\.(min|bundle|generated)\.[a-z]+$|\.(map|snap)$|_pb2?\.\w+$/, STYLE = /\.(css|scss|sass|less)$/, DATA = /\.(json|ya?ml|toml|ini|cfg|csv|xml|lock|env\.example|svg)$/i, kindOf = (p) => LOCK.test(p) || MADE.test(p) ? "made" : TEST.test(p) ? "test" : DOCS.test(p) ? "docs" : STYLE.test(p) ? "style" : family(p) || /\.(html?|sql|sh|prisma|graphql)$/.test(p) ? "code" : DATA.test(p) || /(^|\/)(Dockerfile|Makefile|Procfile)$/.test(p) ? "config" : "other", baseName = (p) => p.split("/").pop(), say = (s) => String(s).replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/[_-]+/g, " ").toLowerCase().trim(), short = (s, n = 64) => s.length > n ? `${s.slice(0, n - 1).trimEnd()}\u2026` : s, code = (s, n = 64) => `\`${short(String(s).trim().replace(/`/g, "'"), n)}\``, plural = (n, w) => `${n} ${n === 1 || w.endsWith("s") ? w : `${w}s`}`, SECRET = /\bsk-(?:ant-|proj-|live-)?[A-Za-z0-9_-]{20,}|\b(?:sk|rk|pk)_live_[A-Za-z0-9]{16,}|\bgh[posur]_[A-Za-z0-9]{30,}|\bgithub_pat_\w{40,}|\bxox[abpr]-[\w-]{20,}|\bAKIA[0-9A-Z]{16}\b|\bAIza[\w-]{35}\b|\beyJ[\w-]{10,}\.eyJ[\w-]{10,}\.[\w-]{10,}|\bglpat-[\w-]{20,}|\bwhsec_[\w+/=]{20,}|\bSG\.[\w-]{16,}\.[\w-]{16,}|-----BEGIN [A-Z ]*PRIVATE KEY/, SECRETISH = /\b(?:api[_-]?key|secret|token|passw(?:or)?d|private[_-]?key|credential)s?\b["']?\s*[:=]\s*["'`][^"'`\s${]{12,}["'`]/i, holdsSecret = (s) => SECRET.test(s) || SECRETISH.test(s) && !/example|placeholder|your[_-]|xxxx|test|dummy|changeme|<|process\.env/i.test(s), hide = (s) => holdsSecret(s) ? s.replace(/(["'`])[^"'`]{8,}\1/g, "$1\u2022\u2022\u2022\u2022\u2022\u2022$1").replace(SECRET, "\u2022\u2022\u2022\u2022\u2022\u2022") : s, LIT = /(["'`])((?:\\.|(?!\1).)*)\1|(?<![\w$.])-?\d[\d_]*(?:\.\d+)?(?:e[+-]?\d+)?\b|\b(?:true|false|True|False)\b/g, literals = (s) => [...s.matchAll(LIT)].map((m) => ({ v: m[0], at: m.index, text: m[2] })), bones = (s) => s.replace(LIT, "\xA7").replace(/\s+/g, "").replace(/[;,]$/, ""), nameBefore = (s, at) => {
  let b = s.slice(0, at), typed = /(?:^\s*|[(,]\s*|\b(?:const|let|var|val|mut|static|readonly|private|public|protected|export)\s+)([\w$]+)[?!]?\s*:\s*(?:[^=(),:[\]<>{}]|\[[^\]]*\]|<[^<>]*>)+=\s*["'-]?$/.exec(
    b
  )?.[1];
  if (typed && !/^(?:default|else|try|finally|case)$/.test(typed)) return typed;
  let m = /([\w$.]+)\s*(?:\?\?|\|\|)?\s*(?:===?|!==?|[<>]=?|[:=]|\+=|-=)\s*(?:[\w$.]+\s*\*\s*)?["'(]?$/.exec(
    b
  ) || /([\w$]+)\(\s*$/.exec(b) || /([\w$.]+)[^\w$]*$/.exec(b);
  return m ? m[1].split(".").pop() : "";
}, CHECK = /^\s*(?:\}?\s*(?:else\s+)?if|elif|unless|guard|assert\w*|require|invariant|ensure|when)\b/, REFUSES = /\b(?:throw|raise|(?<!\.\s*)abort|reject|deny|forbidden|unauthori[sz]ed|redirect|panic!?|exit|assert\w*|invariant)\b|\b40[0-9]\b|\breturn\s*(?:;|$|\}|null\b|undefined\b|false\b|None\b|False\b|nil\b|err\b|''|""|\[\]|\{\s*\}|next\(\s*(?:new|err))/im, TURNS_AWAY = /\b(?:throw|raise|(?<!\.\s*)abort|reject|deny|forbidden|unauthori[sz]ed|redirect|panic!?|invariant)\b|\b40[0-9]\b|\breturn\s*(?:err\b|fmt\.Errorf|errors\.)/i, GUARD_WORD = /\b(?:auth\w*|permission\w*|is_?admin|has_?role|owner_?id|is_?owner|sanitiz\w*|validate\w*|verify\w*|verified|csrf\w*|is_?allowed|allowed\(|forbid\w*|signature)\b/i, UNFINISHED = /\b(?:TODO|FIXME|XXX|HACK)\b|not (?:yet )?implemented|\bplaceholder (?:implementation|data|for)\b|\bmock(?:ed)? (?:data|response)\b|\bstub(?:bed)?\b.*(?:for now|later)|for now,/i, HALF = /not (?:yet )?implemented|\bplaceholder\b|\bmock(?:ed)? (?:data|response)\b|\bstub(?:bed)?\b|for now\b|hard-?coded|\bimplement (?:this|me|real|actual)|really |actual(?:ly)? (?:call|send|save)/i, CASE = /^\s*(?:(?:it|test|specify)(?:\.\w+)*\s*[(`]|(?:async\s+)?def\s+test_|func\s+(?:Test|Fuzz)\w*\(|#\[(?:\w+::)?test\]|@Test\b)/, SILENCED = /@ts-(?:ignore|nocheck|expect-error)|eslint-disable|# ?noqa|# ?type: ?ignore|#\[allow\(|@SuppressWarnings|\/\/ ?nolint|\bas any\b|biome-ignore|rubocop:disable/, SKIP = /\b(?:it|test|describe)\.skip\b|\b(?:xit|xtest|xdescribe)\(|@pytest\.mark\.skip\b(?!if)|@unittest\.skip|\bt\.Skip\(|#\[ignore\]|@Disabled\b|@Ignore\b|@(?:module|describe)?tag\s+:?skip\b/, EXPECT = /\b(?:expect|assert\w*|should)\b\s*[.(!]|\brequire\.[A-Z]\w*\(|^\s*assert\b|\.to(?:Be|Equal|Have|Match|Throw)\w*\(/, ROUTE = /\b(?:app|router|server|api|r|e|mux|route|blueprint|bp|fastify)\.(get|post|put|patch|delete|GET|POST|PUT|PATCH|DELETE|HandleFunc|Handle|route)\(\s*["'`](\/[^"'`]*)["'`]/, DECOR = /@(?:app|router|api|bp|blueprint)\.(get|post|put|patch|delete|route)\(\s*["'](\/[^"']*)["']/, ENVS = /(?:process\.env\.|import\.meta\.env\.|os\.environ(?:\.get)?[([]\s*["']|os\.getenv\(\s*["']|getenv\(\s*["']|Deno\.env\.get\(\s*["']|os\.Getenv\(\s*["']|env::var\(\s*["']|ENV\[["'])([A-Z][A-Z0-9_]{2,})/g, REACH_OUT = /\bfetch\(\s*["'`](https?:\/\/[^"'`/]+)|\baxios\.\w+\(\s*["'`](https?:\/\/[^"'`/]+)|requests\.\w+\(\s*f?["'](https?:\/\/[^"'/]+)/, DESTROY = /\b(?:DROP\s+(?:TABLE|COLUMN|DATABASE)|TRUNCATE\s+TABLE|DELETE\s+FROM\s+\w+\s*(?:;|$|["'`]))|\brm\s+-rf\b|\brmtree\(|\bunlinkSync\(|\brmSync\(|\.deleteMany\(\s*(?:\{\s*\})?\s*\)|\bshutil\.rmtree/i, JSX_TEXT = />\s*([^<>{}]*[A-Za-z][^<>{}]*?)\s*</, UI_ATTR = /\b(?:placeholder|title|label|aria-label|alt|heading|message|text|description)\s*[=:]\s*(?:\{\s*)?["'`]([^"'`]{2,})["'`]/, plainOf = (s) => s.replace(/["'`]/g, "'").replace(/[;,]\s*$/gm, "").replace(/,(\s*[)\]}])/g, "$1").replace(/\s+/g, "").replace(/^\((.*)\)=>/, "$1=>"), same = (a, b) => plainOf(a) === plainOf(b) || a.replace(/\s+/g, "") === b.replace(/\s+/g, "");
function packages(text, fam) {
  let out = /* @__PURE__ */ new Map();
  return text.split(`
`).forEach((s, i) => {
    let m = null;
    fam === "js" ? m = /(?:from|import|require\()\s*["']([^"'.][^"']*)["']/.exec(s) : fam === "py" && (m = /^\s*(?:from\s+([A-Za-z_]\w*)|import\s+([A-Za-z_]\w*))/.exec(s));
    let v = m && (m[1] || m[2]);
    if (!v || /^(?:node:|@\/|~|#|\$|src\/|virtual:)/.test(v)) return;
    let name = v.startsWith("@") ? v.split("/").slice(0, 2).join("/") : v.split("/")[0];
    out.has(name) || out.set(name, i + 1);
  }), out;
}
function manifest(p, was, now) {
  let facts = [], line = (key) => Math.max(1, now.split(`
`).findIndex((s) => s.includes(`"${key}"`)) + 1);
  try {
    let a = JSON.parse(was || "{}"), b = JSON.parse(now || "{}"), deps = (j) => ({ ...j.devDependencies, ...j.dependencies }), [x, y] = [deps(a), deps(b)], real = (n) => !!b.dependencies?.[n], added = Object.keys(y).filter((n) => !(n in x));
    for (let n of added.slice(0, 6))
      facts.push({
        kind: "package",
        weight: real(n) ? 58 : 30,
        title: `Added a package: ${code(n)}`,
        more: real(n) ? "Code from outside your project now runs in it." : "Used while building, not by the people using it.",
        p,
        line: line(n),
        side: "now",
        name: n,
        need: [n],
        now: `"${n}": "${y[n]}"`
      });
    for (let n of Object.keys(x).filter((k) => !(k in y)).slice(0, 6))
      facts.push({
        kind: "package",
        weight: 34,
        title: `Removed a package: ${code(n)}`,
        p,
        line: 1,
        side: "was",
        name: n,
        need: [n],
        was: `"${n}": "${x[n]}"`
      });
    for (let n of Object.keys(y).filter((k) => x[k] && x[k] !== y[k]).slice(0, 6)) {
      let big = (/\d+/.exec(x[n]) || [])[0] !== (/\d+/.exec(y[n]) || [])[0];
      facts.push({
        kind: "package",
        weight: big ? 44 : 14,
        title: `${code(n)} moved from ${x[n]} to ${y[n]}`,
        more: big ? "A big jump: things may work differently." : "",
        p,
        line: line(n),
        side: "now",
        name: n,
        need: [n],
        was: `"${n}": "${x[n]}"`,
        now: `"${n}": "${y[n]}"`
      });
    }
    for (let n of Object.keys(b.scripts || {}).filter((k) => a.scripts?.[k] && a.scripts[k] !== b.scripts[k]).slice(0, 4))
      facts.push({
        kind: "config",
        weight: 26,
        title: `The ${code(n)} command does something else now`,
        p,
        line: line(n),
        side: "now",
        name: n,
        need: [n],
        was: a.scripts[n],
        now: b.scripts[n]
      });
  } catch {
  }
  return facts;
}
var rareNames = (s) => [
  ...new Set(
    (String(s || "").match(/[A-Za-z_$][\w$]{6,}/g) || []).filter(
      (w) => /[a-z][A-Z]|_/.test(w) && !/^(?:undefined|instanceof|toString|hasOwnProperty|isinstance|addEventListener|querySelector)$/.test(
        w
      )
    )
  )
], wordsIn = (s) => [
  ...new Set(
    say(s).split(/[^a-z0-9]+/).filter((w) => w.length > 2 && !STOP.has(w))
  )
], STOP = new Set(
  "the and for with from this that into its was are has have had not but you your our out now new old get set use used can will all any one two add added adds change changed changes update updated updates fix fixed file files code line lines function test tests const let var return true false null undefined string number value values name data type types app src lib index main util utils helper helpers component components".split(
    " "
  )
);
function readFile(f, was, now, swept = /* @__PURE__ */ new Set(), checks = []) {
  let facts = [], { p } = f, kind = kindOf(p), fam = family(p);
  if (was ??= "", now ??= "", kind === "made" || kind === "other" || f.binary) return { facts, pieces: [] };
  if (baseName(p) === "package.json")
    return {
      facts: manifest(p, was, now).map(
        (x) => /(^|\/)(examples?|demos?|samples?|playgrounds?|benchmarks?|sandbox|tests?|e2e|fixtures?)\//.test(
          p
        ) ? { ...x, weight: Math.min(x.weight, 24) } : x
      ),
      pieces: []
    };
  let gone = f.hunks.flatMap((h) => h.rows.filter((r) => r.t === "-")), come = f.hunks.flatMap((h) => h.rows.filter((r) => r.t === "+")), goneSet = new Set(gone.map((r) => plainOf(r.s))), comeSet = new Set(come.map((r) => plainOf(r.s))), lost = gone.filter((r) => r.s.trim() && !comeSet.has(plainOf(r.s)) && !swept.has(r)), fresh = come.filter((r) => r.s.trim() && !goneSet.has(plainOf(r.s)) && !swept.has(r)), isTest = kind === "test", add = (x) => facts.push({ p, side: "now", ...x });
  for (let r of fresh)
    r.s.length < 2e3 && (isTest ? SECRET.test(r.s) && !/fake|dummy|test|example|xxxx|1234/i.test(r.s) : holdsSecret(r.s)) && add({
      kind: "secret",
      weight: 99,
      title: "A secret looks to be written in the code",
      more: "Anyone who can read the code can use it. Move it to a private setting and make a new one.",
      line: r.b,
      now: hide(r.s),
      words: ["secret", "key", "token"]
    });
  if (kind === "docs") return { facts, pieces: [] };
  let A = was ? symbols(was, p) : [], B = now ? symbols(now, p) : [], am = was.split(`
`), bm = now.split(`
`), mA = fam ? mask(was, fam, !0).split(`
`) : am, mB = fam ? mask(now, fam, !0).split(`
`) : bm, cB = fam ? mask(now, fam).split(`
`) : bm, inA = (n) => [...A].reverse().find((s) => s.start <= n && s.end >= n), inB = (n) => [...B].reverse().find((s) => s.start <= n && s.end >= n), realA = (r) => mA[r.a - 1]?.trim(), realB = (r) => mB[r.b - 1]?.trim(), cfg = (L) => /\.rs$/.test(p) ? L.findIndex((l) => /^\s*#\[cfg\(test\)\]/.test(l)) : -1;
  for (let [L, list2, key] of [
    [am, lost, "a"],
    [bm, fresh, "b"]
  ]) {
    let from = cfg(L);
    if (from >= 0)
      for (let i = list2.length - 1; i >= 0; i--)
        list2[i][key] > from && swept.add(list2.splice(i, 1)[0]);
  }
  let pieces = [], Am = new Map(A.map((s) => [s.id, s])), Bm = new Map(B.map((s) => [s.id, s])), bodyOf = (lines, s) => lines.slice(s.start - 1, s.end).join(`
`), isReq = (lines, s) => s.kind === "value" && /require\(|import\(/.test(lines[s.start - 1]), goneThings = [];
  for (let s of B) {
    let o = Am.get(s.id);
    if (o)
      same(bodyOf(mA, o), bodyOf(mB, s)) || pieces.push({
        what: "changed",
        s,
        o,
        p,
        lines: Math.max(s.end - s.start, o.end - o.start) + 1
      });
    else {
      let form = /\.exs?$/.test(p) && Am.has(s.id.replace(/#\d+$/, ""));
      isReq(mB, s) || pieces.push({ what: "new", s, p, form, lines: s.end - s.start + 1 });
    }
  }
  for (let o of A) !Bm.has(o.id) && !isReq(mA, o) && goneThings.push(o);
  for (let o of goneThings) {
    let body = bodyOf(mA, o).split(o.name).join(""), twin = pieces.find(
      (x) => x.what === "new" && !x.renamed && x.s.kind === o.kind && alike(body, bodyOf(mB, x.s).split(x.s.name).join("")) > 0.75
    );
    twin && twin.s.name === o.name ? (twin.what = "changed", twin.o = o, twin.renamed = twin.moved = !0) : twin ? (twin.what = "renamed", twin.o = o, twin.renamed = !0) : pieces.push({
      what: "gone",
      s: o,
      o,
      p,
      home: !o.in || B.some((x) => x.name === o.in),
      lines: o.end - o.start + 1
    });
  }
  let inner = new Set(
    pieces.filter((x) => x.s.in).map((x) => `${x.what === "gone" ? "a" : "b"}${x.s.in}`)
  ), fresh2 = new Set(
    pieces.filter((x) => x.what === "new" && x.s.kind === "class").map((x) => x.s.name)
  ), shown = pieces.filter(
    (x) => !(x.what === "new" && fresh2.has(x.s.in)) && !(x.s.kind === "class" && x.what === "changed" && inner.has(`b${x.s.name}`))
  );
  for (let x of shown)
    if (x.what === "changed" && x.s.kind === "function") {
      let [a, b] = [paramNames(x.o.sig, p), paramNames(x.s.sig, p)], more = b.filter((n) => !a.includes(n)), less = a.filter((n) => !b.includes(n)), bareName = (n) => n.replace(/^_+/, ""), only = a.length === b.length && (/\.exs?$/.test(p) || a.every((n, i) => bareName(n) === bareName(b[i])));
      if ((more.length || less.length) && a.join() !== b.join() && !only) {
        x.takes = {
          was: a,
          now: b,
          more,
          less,
          // (two of one name: a call may mean the other one)
          needs: owed(x.s.sig) > owed(x.o.sig) && !B.some((o) => o !== x.s && o.kind === "function" && o.name === x.s.name),
          owed: owed(x.s.sig)
        };
        let called = code(goesBy(x.s)), t = more.length && less.length ? `${called} takes different things now` : more.length ? `${called} now takes ${more.slice(0, 3).map((n) => code(n, 40)).join(", ")}` : `${called} no longer takes ${less.slice(0, 3).map((n) => code(n, 40)).join(", ")}`;
        add({
          kind: "takes",
          weight: isTest ? 12 : 46,
          title: t,
          line: x.s.start,
          name: x.s.name,
          was: am[x.o.start - 1],
          now: bm[x.s.start - 1],
          need: [x.s.name],
          words: more.concat(less)
        });
      }
    }
  let used = /* @__PURE__ */ new Set();
  for (let h of f.hunks) {
    let minus = h.rows.filter(
      (r) => r.t === "-" && r.s.trim() && !comeSet.has(plainOf(r.s)) && !swept.has(r)
    ), plus = h.rows.filter(
      (r) => r.t === "+" && r.s.trim() && !goneSet.has(plainOf(r.s)) && !swept.has(r)
    );
    for (let a of minus) {
      if (!realA(a) && kind === "code") continue;
      let b = plus.find(
        (x2) => !used.has(x2) && bones(x2.s) === bones(a.s) && bones(a.s).length > 1
      );
      if (!b) continue;
      let la = literals(a.s), lb = literals(b.s), diff2 = la.map((v, i) => [v, lb[i]]).filter(
        ([x2, y2]) => y2 && (x2.text != null && y2.text != null ? x2.text !== y2.text : x2.v !== y2.v)
      );
      if (!diff2.length || diff2.length > 3 || /\b(?:from|import|require)\b/.test(a.s) || isTest && (!EXPECT.test(b.s) || diff2.length > 1 && diff2.every(([v]) => v.text != null)))
        continue;
      used.add(b), a.paired = b.paired = !0;
      let [x, y] = isTest && diff2.find(([v]) => v.text == null) || diff2[0], home = inB(b.b);
      if (x.text != null && /\w+:"/.test(x.text)) continue;
      let wordy = x.text != null && /[A-Za-z]{2,}\s|^[A-Z]/.test(x.text || y.text || "") && !(/^[A-Z][A-Z0-9_]*$/.test(x.text) && /^[A-Z][A-Z0-9_]*$/.test(y.text || "")), env2 = [...b.s.slice(0, y.at).matchAll(ENVS)].filter(
        (m) => /^["'\])!]*\s*(?:,|\?\?|\|\||or\b)\s*$/.test(b.s.slice(m.index + m[0].length, y.at))
      ).map((m) => m[1]).find((n) => a.s.includes(n)), seen = JSX_TEXT.test(b.s) || UI_ATTR.test(b.s);
      if (x.text != null && (wordy || seen) && !isTest) {
        (kind === "code" || seen) && add({
          kind: "words",
          weight: seen ? 40 : 28,
          title: `Words changed: ${wordsApart(x.text, y.text)}`,
          line: b.b,
          was: a.s,
          now: b.s,
          words: wordsIn(y.text),
          need: []
        });
        continue;
      }
      if (x.text != null && [x, y].some(
        (v) => /\\[dwsbDWS.]|\[\^?[^\]]{2,}\]|\(\?|[)\]][*+?]|\{\d+,?\d*\}/.test(v.text || "")
      ) && kind === "code" && // (brackets and stars are in many a text: it has to be used as a pattern)
      /\b(?:re|regexp?|rx|pattern|match\w*|test|exec|search|sub|split|scan|replace\w*|valid\w*|compile|preg_\w+)\b|regex|pattern|\br["']/i.test(
        `${bm[b.b - 2] || ""} ${b.s.slice(0, y.at)} ${b.s.slice(y.at + y.v.length)}`
      )) {
        isTest || add({
          kind: "pattern",
          weight: 58,
          title: `A matching pattern changed in ${code(home?.name || baseName(p))}`,
          more: "It decides which text is accepted.",
          line: b.b,
          name: home?.name,
          was: a.s,
          now: b.s,
          need: [home?.name].filter(Boolean),
          words: [
            "regex",
            "regexp",
            "pattern",
            "match",
            "matching",
            "accept",
            "accepts",
            "reject",
            "allow",
            "allows",
            "valid",
            "validator",
            "validation",
            "loosen",
            "tighten"
          ]
        });
        continue;
      }
      if (x.text != null && x.text.length > 60 || [x, y].some(
        (v) => v.text != null && /\$\{|=>|[;{}]\s*$|^\s*(?:if|else|return)\b/.test(v.text)
      ) || /^(?:tests?|mod_tests|test_\w+)$/.test(home?.in || home?.name || "") || /\[\s*$/.test(b.s.slice(0, y.at)) && /^\s*\]/.test(b.s.slice(y.at + y.v.length)))
        continue;
      let made2 = /\b(?=\w*\d)[a-f0-9]{7,}\b|[?&]v=|^\d{4}-\d\d-\d\d|integrity|sha\d+-/i.test(
        `${x.text ?? ""} ${y.text ?? ""}`
      ), named = nameBefore(b.s, y.at), prefix = /^(?:r|b|f|u|rb|br|fr)$/i.test(named);
      if (prefix && /f/i.test(named) && [x, y].some((v) => /\{/.test(v.text || ""))) continue;
      let nm = (prefix ? "" : named) || (home?.kind === "value" ? home.name : ""), css = kind === "style", asset = /^(?:href|src|srcset|poster)$/i.test(nm) || /\.(?:css|js|png|jpe?g|svg|webp|mp4|woff2?)(?:$|\?)/.test(y.text || ""), bump = /version|build|rev(?:ision)?$/i.test(nm), weight2 = made2 ? 6 : isTest ? 16 : css ? 12 : asset ? 18 : bump ? 26 : kind === "config" ? 38 : /limit|max|min|timeout|retr|ttl|expire|rate|price|cost|fee|tax|amount|size|count|threshold|delay|interval|days|hours|quota|port|model|temperature/i.test(
        nm + (home?.name || "")
      ) ? 74 : 52;
      add({
        kind: "value",
        more: env2 && kind === "code" ? `That\u2019s what it is when nobody sets ${code(env2)}.` : home && home.name !== nm && kind === "code" ? `In ${code(/^(?:__init__|constructor)$/.test(home.name) && home.in ? home.in : home.name)}.` : "",
        weight: weight2,
        title: nm ? `${code(nm)} went from ${lit(x.v)} to ${lit(y.v)}` : `${lit(x.v)} became ${lit(y.v)}`,
        line: b.b,
        name: nm || home?.name || "",
        was: a.s,
        now: b.s,
        need: [nm || home?.name].filter(Boolean),
        words: [strip(y.v), ...wordsIn(nm || home?.name || "")],
        num: strip(y.v)
      });
    }
    if (kind === "code" && !isTest)
      for (let a of minus) {
        if (a.paired) continue;
        let t = JSX_TEXT.exec(a.s)?.[1], b = t && plus.find(
          (x) => !x.paired && JSX_TEXT.test(x.s) && x.s.replace(JSX_TEXT, "><") === a.s.replace(JSX_TEXT, "><")
        ), n = b && JSX_TEXT.exec(b.s)[1];
        !n || n === t || (a.paired = b.paired = !0, add({
          kind: "words",
          weight: 42,
          title: `Words on the screen changed: ${wordsApart(t, n)}`,
          line: b.b,
          was: a.s,
          now: b.s,
          words: wordsIn(n),
          need: []
        }));
      }
  }
  if (kind === "code" && fam)
    for (let h of f.hunks) {
      let minus = h.rows.filter(
        (r) => r.t === "-" && !r.paired && r.s.trim() && !swept.has(r) && realA(r)
      ), plus = h.rows.filter(
        (r) => r.t === "+" && !r.paired && r.s.trim() && !swept.has(r) && realB(r)
      );
      for (let a of minus)
        for (let b of plus) {
          if (b.paired) continue;
          let d = signs(a.s, b.s);
          if (!d) continue;
          a.paired = b.paired = !0;
          let home = inB(b.b), [from, to] = d, at = home?.name || baseName(p), waits = from === "await" && !to, title = waits ? `${code(at)} no longer waits for something` : from === "!" && !to ? `A \u201Cnot\u201D is gone in ${code(at)}` : to === "!" && !from ? `A \u201Cnot\u201D was added in ${code(at)}` : from ? to ? `${code(from)} is now ${code(to)} in ${code(at)}` : `${code(from)} is gone in ${code(at)}` : `${code(to)} was added in ${code(at)}`, more = waits ? "It carries on before that\u2019s finished, and won\u2019t see it fail." : from === "await" || to === "await" ? "" : SIGNS[`${from} ${to}`] || "That line asks the opposite now.";
          add({
            kind: "sign",
            weight: to === "await" && !from ? 30 : /^[<>]=?$/.test(from) && /^[<>]=?$/.test(to) ? 64 : waits ? 66 : 70,
            title,
            more,
            line: b.b,
            name: home?.name,
            was: a.s,
            now: b.s,
            need: [home?.name].filter(Boolean),
            words: waits ? ["await", "wait", "background", "async"] : [
              "condition",
              "comparison",
              "boundary",
              "include",
              "inclusive",
              "invert",
              "flip",
              "logic",
              "operator",
              "exactly",
              ...wordsIn(b.s)
            ]
          });
          break;
        }
    }
  if (kind === "code" && fam)
    for (let h of f.hunks) {
      let plus = h.rows.filter((r) => r.t === "+" && !r.paired && !swept.has(r) && realB(r));
      for (let a of h.rows) {
        if (a.t !== "-" || a.paired || swept.has(a) || !realA(a)) continue;
        let b = plus.find((x) => !x.paired && lessAsked(a.s, x.s)), what2 = b && lessAsked(a.s, b.s), [i, j] = [h.rows.indexOf(a), h.rows.indexOf(b)], beside = h.rows.slice(Math.max(0, Math.min(i, j) - 2), Math.max(i, j) + 3);
        if (!what2 || beside.some((x) => x !== a && x !== b && x.t !== " " && x.s.trim()) || !(what2.match(/[A-Za-z_$][\w$]*/g) || []).some(
          (n) => !/^(?:not|self|this|is|in|None|null|true|false|True|False|undefined)$/.test(n) && new RegExp(`(?<![\\w$])${n.replace(/\$/g, "\\$")}(?![\\w$])`).test(mB.join(`
`))
        ))
          continue;
        a.paired = b.paired = !0, b.checked = !0;
        let home = inB(b.b);
        add({
          kind: "check-gone",
          weight: 70,
          title: `${code(home?.name || baseName(p))} asks one thing less`,
          more: `It no longer needs ${code(what2, 70)}.`,
          line: b.b,
          name: home?.name,
          was: a.s,
          now: b.s,
          need: [home?.name].filter(Boolean),
          words: ["condition", "requirement", ...wordsIn(what2)]
        });
      }
    }
  let near = (rows, r, key) => (/\{\s*$|:\s*$|\)\s*$/.test(r.s) ? rows.filter((x) => x[key] >= r[key] && x[key] - r[key] <= 2) : [r]).map((x) => x.s).join(`
`);
  if (kind === "code") {
    let goesOn = (body, after, here, line = 0) => {
      if (/^\s*\}?\s*(?:else|elif)\b/.test(after)) return !1;
      let sets = body.map((l) => /^([\w$.]+)\s*:?=(?!=)/.exec(l)?.[1]).filter(Boolean), own2 = fresh.filter((x) => x.b !== line && inB(x.b)?.id === here.id);
      if (own2.some(
        (x) => CHECK.test(x.s) && sets.some(
          (n) => new RegExp(`(?<![\\w$.])${n.replace(/[$.]/g, "\\$&")}(?![\\w$])`).test(x.s)
        )
      ) || own2.some((x) => TURNS_AWAY.test(x.s)))
        return !1;
      let carries = body.every(
        (l) => /^(?:pass|;|[)}\]]+[;,]?)$/.test(l) || /^(?:console\.\w+|(?:self\.|this\.)?_?(?:log|logger|logging|slog|warnings)\.(?!fatal|panic)\w+)\(.*\)?;?$/i.test(
          l
        ) || /^[\w$.[\]]+\s*:?=(?!=)/.test(l) && !/[\w$]\s*\(/.test(
          l.replace(/\b(?:Math\.\w+|Number|String|int|float|str|max|min)\s*\(/g, "(")
        )
      ), notes = body.some(
        (l) => /^[\w$.]*(?:err|msg|message|fail|valid|ok|problem|reason|status|code|result|bad|abort|stop)\w*\s*:?=/i.test(
          l
        )
      );
      return carries && !notes;
    }, asksOnly = (r) => {
      let at = r.s.search(
        /\b(?:throw|raise)\b|\breturn\b.*\b(?:err|fmt\.Errorf\(|errors\.New\()/
      );
      return at < 0 ? "" : r.s.slice(0, at).replace(/\{\s*$/, "").trim();
    }, softened = (r, twin, here) => {
      let ask2 = asksOnly(r);
      if (!here) return null;
      let now2 = (cB[twin.b - 1] || "").trim();
      if (!ask2 || !now2.startsWith(ask2)) return null;
      let rest = now2.slice(ask2.length).trim(), into = (l) => /^\s*/.exec(l)[0].length, deep = into(bm[twin.b - 1]), open = /^\{?$/.test(rest), body = open ? [] : [rest.replace(/^\{\s*|\s*\}$/g, "")], i = twin.b;
      for (; i < here.end && (!bm[i].trim() || into(bm[i]) > deep); i++)
        open && cB[i]?.trim() && body.push(cB[i].trim());
      return !body.length || !goesOn(body, bm[i] || "", here, twin.b) ? null : { now: body[0] };
    };
    for (let r of lost) {
      if (r.paired || !realA(r)) continue;
      let about2 = near(gone, r, "a"), guard = GUARD_WORD.test(r.s), firm = TURNS_AWAY.test(about2);
      if (!CHECK.test(r.s) || !(REFUSES.test(about2) || guard)) continue;
      let ask2 = asksOnly(r), twin = ask2 && fresh.find((x) => !x.checked && x.s.trim().startsWith(ask2)) || fresh.find((x) => CHECK.test(x.s) && !x.checked && alike(x.s, r.s) > 0.5), home = inA(r.a);
      if (!(home && !Bm.has(home.id) && !pieces.some((x) => x.what === "renamed" && x.o === home)))
        if (twin) {
          twin.checked = !0;
          let soft = !isTest && home && softened(r, twin, Bm.get(home.id));
          soft ? add(lets(home, condition(r.s), twin.b, r.s, soft.now)) : twin.s.trim() !== r.s.trim() && add({
            kind: "check",
            weight: guard ? 76 : firm ? 58 : 36,
            title: `A check changed in ${code(home?.name || baseName(p))}`,
            more: "It decides when this stops early.",
            line: twin.b,
            name: home?.name,
            was: r.s,
            now: twin.s,
            need: [home?.name].filter(Boolean),
            words: wordsIn(r.s)
          });
        } else survives(gone, r, now, fresh) || movedTo(r.s, checks) || asks(
          r.s,
          fresh.filter(
            (x) => !home || !Bm.get(home.id) || x.b >= Bm.get(home.id).start && x.b <= Bm.get(home.id).end
          ).map((x) => cB[x.b - 1]).join(`
`)
        ) ? add({
          kind: "check",
          weight: guard ? 50 : 34,
          title: `A check was rewritten${home ? ` in ${code(home.name)}` : ""}`,
          more: `It\u2019s about ${code(condition(r.s), 70)}.`,
          line: Bm.get(home?.id)?.start || r.a,
          side: Bm.get(home?.id) ? "now" : "was",
          name: home?.name,
          was: r.s,
          need: [home?.name].filter(Boolean),
          words: wordsIn(condition(r.s))
        }) : add({
          kind: "check-gone",
          weight: guard ? 92 : firm ? 74 : 48,
          title: `A check is gone from ${code(home?.name || baseName(p))}`,
          more: `It used to stop ${stopsAt(r.s)} ${code(condition(r.s), 70)}.`,
          line: r.a,
          side: "was",
          name: home?.name,
          was: r.s,
          need: [home?.name].filter(Boolean),
          words: ["remove", "removed", "check", "drop", "dropped", ...wordsIn(condition(r.s))]
        });
    }
    let nowAt = (n) => {
      let d = 0;
      for (let h of f.hunks)
        for (let r of h.rows)
          (r.t === "-" ? r.a < n : r.t === "+" && r.b <= n + d) && (d += r.t === "-" ? -1 : 1);
      return n + d;
    };
    for (let r of lost) {
      if (r.paired || isTest || !realA(r) || !/^\s*(?:throw|raise)\b|^\s*return\b.*\b(?:err|fmt\.Errorf\(|errors\.New\()/.test(r.s))
        continue;
      let home = inA(r.a), here = home && Bm.get(home.id);
      if (!here) continue;
      let into = (l) => /^\s*/.exec(l)[0].length, ask2 = r.a - 2;
      for (; ask2 >= home.start - 1 && r.a - ask2 < 14 && (!am[ask2].trim() || into(am[ask2]) >= into(r.s)); )
        ask2--;
      let opens = ask2;
      if (/^\s*\)/.test(am[ask2] || ""))
        for (ask2--; ask2 >= home.start - 1 && (!am[ask2].trim() || into(am[ask2]) > into(am[opens])); ask2--) ;
      if (ask2 < home.start - 1 || r.a - ask2 >= 14 || !CHECK.test(mA[ask2])) continue;
      let deep = into(am[ask2]), asked = am.slice(ask2, opens + 1), at = nowAt(ask2 + 1) - 1;
      if (asked.some((l, i) => bm[at + i] !== l)) continue;
      let body = [], after = "";
      for (let i = at + asked.length; i < here.end; i++) {
        if (bm[i].trim() && into(bm[i]) <= deep) {
          after = bm[i];
          break;
        }
        cB[i]?.trim() && body.push(cB[i].trim());
      }
      if (!goesOn(body, after, here)) continue;
      r.paired = !0;
      let asks2 = condition(asked.map((l) => l.trim()).join(" "));
      add(lets(home, asks2, at + 1, r.s, body.find((l) => /\w/.test(l)) || ""));
    }
    for (let r of lost) {
      if (r.paired || isTest || !/^\s*(?:throw\s+[\w$]+|raise(?:\s+\w+)?)\s*;?\s*$/.test(r.s) || !realA(r))
        continue;
      let above = mA.slice(Math.max(0, r.a - 9), r.a - 1).reverse(), at = above.findIndex((l) => /\bcatch\b|^\s*except\b/.test(l)), home = inA(r.a);
      at < 0 || above.slice(0, at).some((l) => /^\s*(?:try|function|def)\b/.test(l)) || !home || !Bm.has(home.id) || fresh.some((x) => /\b(?:throw|raise|reject|return)\b/.test(x.s) && inB(x.b)?.id === home.id) || add({
        kind: "swallow",
        weight: 66,
        title: `An error is no longer passed on in ${code(home.name)}`,
        more: "If this fails, what called it isn\u2019t told.",
        line: r.a,
        side: "was",
        name: home.name,
        was: r.s,
        need: [home.name],
        words: ["error", "errors", "throw", "raise", "swallow", "ignore", "silently", "fail"]
      });
    }
    for (let r of fresh) {
      let s = r.s;
      if (!realB(r)) {
        UNFINISHED.test(s) && add({
          kind: "unfinished",
          weight: HALF.test(s) ? 70 : 44,
          title: HALF.test(s) ? "Something is left unfinished" : "A note for later",
          more: `The code says: \u201C${short(s.replace(/^[\s/*#<!-]+|[\s*/>-]+$/g, ""), 90)}\u201D`,
          line: r.b,
          name: inB(r.b)?.name,
          now: s,
          words: ["todo", "placeholder", "stub", "mock", "unfinished", "implemented", "later"]
        }), SILENCED.test(s) && add({
          kind: "silenced",
          weight: 48,
          title: "A warning was switched off",
          more: "The tool that checks the code was told to look away here.",
          line: r.b,
          now: s,
          words: ["ignore", "disable", "disabled", "suppress", "lint", "silence"]
        });
        continue;
      }
      let home = inB(r.b), twin = null;
      if (!r.checked && !isTest && CHECK.test(s) && REFUSES.test(near(come, r, "b")) && home && Am.has(home.id) && !(twin = lost.find(
        (x) => !x.paired && !x.asked && CHECK.test(x.s) && inA(x.a)?.id === home.id && alike(x.s, s) > 0.5
      )) && add({
        kind: "check-new",
        weight: GUARD_WORD.test(s) ? 50 : 36,
        title: `${code(home.name)} now checks something first`,
        more: `It stops ${stopsAt(s)} ${code(condition(s), 70)}.`,
        when: condition(s),
        at: stopsAt(s),
        line: r.b,
        name: home.name,
        now: s,
        need: [home.name],
        words: wordsIn(condition(s))
      }), twin && (twin.asked = !0, add({
        kind: "check",
        weight: 36,
        title: `A check changed in ${code(home.name)}`,
        more: `It asks ${code(condition(s), 70)} now.`,
        line: r.b,
        name: home.name,
        was: twin.s,
        now: s,
        need: [home.name],
        words: wordsIn(condition(s))
      })), UNFINISHED.test(s) && !isTest && add({
        kind: "unfinished",
        weight: HALF.test(s) ? 70 : 44,
        title: HALF.test(s) ? "Something is left unfinished" : "A note for later",
        more: `The code says: ${code(s, 90)}`,
        line: r.b,
        name: home?.name,
        now: s,
        words: ["todo", "placeholder", "stub", "mock", "unfinished", "implemented", "later"]
      }), (/\bas any\b/.test(s) || SILENCED.test(s)) && add({
        kind: "silenced",
        weight: 30,
        title: "A warning was switched off",
        more: "The tool that checks the code was told to look away here.",
        line: r.b,
        now: s,
        words: ["any", "ignore", "disable", "suppress", "cast"]
      }), isTest) continue;
      if (/\bcatch\b[^{]*\{\s*\}|\bcatch\s*(?:\([^)]*\))?\s*\{\s*(?:\/\/.*)?$|^\s*except\b[^:]*:\s*(?:pass)?\s*$|\.catch\(\s*\(\s*\w*\s*\)\s*=>\s*(?:\{\s*\}|null|undefined|\[\]|false)\s*\)/.test(
        s
      )) {
        let next = mB.slice(r.b).find((l) => l.trim())?.trim() || "", quietly = (t) => (t.match(/\.catch\(\s*\(?\s*\w*\s*\)?\s*=>|\bcatch\b[^{]*\{\s*\}|\bcatch\b/g) || []).length;
        quietly(mA.join(`
`)) >= quietly(mB.join(`
`)) || (/\{\s*\}|pass\s*$|=>/.test(mB[r.b - 1]) || /^(?:\}|pass\b)/.test(next)) && add({
          kind: "swallow",
          weight: /cancel|close|release|abort|clean|dispose|unlink|destroy|storage|focus|scroll|revoke|unsubscribe/i.test(
            `${bm[r.b - 2] || ""} ${s}`
          ) ? 36 : 60,
          title: `Errors are now ignored${home ? ` in ${code(home.name)}` : ""}`,
          more: "If this fails, nobody is told.",
          line: r.b,
          name: home?.name,
          now: s,
          need: [home?.name].filter(Boolean),
          words: ["error", "errors", "catch", "ignore", "swallow", "silently", "fail"]
        });
      }
      let does = cB[r.b - 1] || "", rt = ROUTE.exec(s) || DECOR.exec(s);
      rt && !lost.some((x) => (ROUTE.exec(x.s) || DECOR.exec(x.s))?.[2] === rt[2]) && add({
        kind: "route",
        weight: 62,
        title: `A new address: ${code(`${/handle|route/i.test(rt[1]) ? "" : `${rt[1].toUpperCase()} `}${rt[2]}`)}`,
        more: "Something outside can now call this.",
        line: r.b,
        now: s,
        need: [rt[2]],
        words: wordsIn(rt[2])
      });
      for (let m of s.matchAll(ENVS))
        !was.includes(m[1]) && !facts.some((x) => x.name === m[1]) && add({
          kind: "setting",
          weight: /\|\||\?\?|get\([^)]*,|\bor\b|^\s*(?:if|elif)\b/.test(s) ? 42 : 60,
          title: `Reads a new setting: ${code(m[1])}`,
          more: /\|\||\?\?|get\([^)]*,|\bor\b|^\s*(?:if|elif)\b/.test(s) ? "It has something to fall back on if you don\u2019t set it." : "Set it on your computer, and wherever this runs.",
          line: r.b,
          name: m[1],
          now: s,
          need: [m[1]]
        });
      let out = REACH_OUT.exec(s);
      if (out) {
        let host = (out[1] || out[2] || out[3]).replace(/^https?:\/\//, "");
        !was.includes(host) && !/^(localhost|127\.|0\.0)/.test(host) && add({
          kind: "outside",
          weight: /(^|\/)(scripts?|tools|bin)\//.test(p) ? 44 : 64,
          title: `Now talks to ${code(host)}`,
          more: "Your app sends something to another company\u2019s computer here.",
          line: r.b,
          now: s,
          need: [host],
          words: wordsIn(host.replace(/^(api|www)\./, "").split(".")[0])
        });
      }
      DESTROY.test(s) && !/^\s*[[/]/.test(does) && !/\bwhere\b/i.test(bm.slice(r.b - 1, r.b + 3).join(" ")) && add({
        kind: "destroy",
        weight: 72,
        title: "Something here deletes things for good",
        line: r.b,
        name: home?.name,
        now: s,
        words: ["delete", "deletes", "remove", "drop", "clean", "cleanup"]
      });
    }
  }
  if (kind === "config")
    for (let r of fresh)
      !r.paired && /\b(?:privileged|allow_all|0\.0\.0\.0|permissions?|public|cors|origin)\b/i.test(r.s) && facts.length < 12 && add({
        kind: "config",
        weight: 34,
        title: "Who can reach this may have changed",
        line: r.b,
        now: r.s,
        words: wordsIn(r.s)
      });
  if (isTest) {
    for (let r of fresh)
      SKIP.test(cB[r.b - 1] || "") && !/\?/.test(cB[r.b - 1]) && !(/\.Skip\(/.test(r.s) && /^\s*(?:if|case|\}?\s*else)\b/.test(cB[r.b - 2] || "")) && add({
        kind: "test-off",
        weight: 82,
        title: "A test was switched off",
        more: "It no longer checks anything.",
        line: r.b,
        now: r.s,
        words: ["skip", "skipped", "disable", "disabled"]
      });
    let [ea, eb] = [
      lost.filter((r) => EXPECT.test(r.s) && !r.paired).length,
      fresh.filter((r) => EXPECT.test(r.s) && !r.paired).length
    ];
    if (f.status === "gone" && EXPECT.test(was))
      add({
        kind: "test-off",
        weight: 78,
        title: `A test file is gone: ${code(baseName(p))}`,
        line: 1,
        side: "was",
        words: ["remove", "removed", "delete", "deleted", "test"],
        need: [baseName(p)]
      });
    else {
      let count = (rx, l) => l.filter((x) => rx.test(x)).length, [ca, cb] = [count(CASE, mA), count(CASE, mB)], [xa, xb] = [count(EXPECT, mA), count(EXPECT, mB)], line = lost.find((r) => EXPECT.test(r.s)) || lost.find((r) => CASE.test(r.s));
      ca === cb && xb < xa && ea > eb && line ? add({
        kind: "test-less",
        weight: 72,
        title: `The same tests now check ${plural(xa - xb, "thing")} fewer in ${code(baseName(p))}`,
        line: line.a,
        side: "was",
        was: line.s,
        words: ["test", "removed", "assertion"]
      }) : cb < ca && line && add({
        kind: "test-less",
        weight: 46,
        title: `${plural(ca - cb, "test")} fewer in ${code(baseName(p))}`,
        line: line.a,
        side: "was",
        was: line.s,
        words: ["test", "removed"]
      });
    }
    let paired = facts.find((x) => x.kind === "value");
    paired && (paired.kind = "test-moved", paired.weight = 50, paired.title = `What a test expects changed in ${code(baseName(p))}`, paired.more = "Was the code wrong, or was the test changed to agree with it?", paired.words = ["test", "expect", "expected", "expectation", "updated"], paired.need = []);
  }
  if (fam === "js" || fam === "py") {
    let [a, b] = [packages(was, fam), packages(now, fam)];
    for (let [n, line] of b)
      !a.has(n) && f.status !== "added" && facts.push({
        kind: "uses",
        weight: 10,
        title: `Now uses ${code(n)}`,
        p,
        line,
        side: "now",
        name: n,
        need: [n],
        quiet: !0
      });
  }
  if (/(^|\/)(examples?|demos?|samples?|playgrounds?|benchmarks?|sandbox)\//.test(p))
    for (let x of facts) x.kind !== "secret" && (x.weight = Math.min(x.weight, 34));
  return { facts, pieces: shown };
}
var owed = (sig) => paramsRaw(sig.replace(/=>/g, "  ")).filter((x, i) => {
  let t = x;
  for (let was = ""; was !== t; )
    was = t, t = t.replace(/\([^()]*\)|\[[^[\]]*\]|\{[^{}]*\}|<[^<>]*>/g, "()");
  return !/=|\.\.\.|^\s*[\w$]+\s*\?|^\s*[*/]/.test(t) && !(i === 0 && /^\s*(?:self|cls|this)\b/.test(t));
}).length, lets = (home, asks2, line, was, now) => ({
  kind: "check-soft",
  weight: 74,
  title: `A check no longer stops anything in ${code(goesBy(home))}`,
  more: `It still asks about ${code(asks2, 70)}, but then carries on.`,
  line,
  name: home.name,
  was,
  now,
  need: [home.name],
  words: ["error", "throw", "raise", "fallback", "instead", "warn", ...wordsIn(asks2)]
}), goesBy = (s) => /^(?:__init__|constructor|initialize)$/.test(s.name) && s.in ? s.in : s.name, paramsRaw = (sig) => {
  let out = [], d = 0, c = "";
  for (let x of `${sig},`)
    "([{<".includes(x) && d++, ")]}>".includes(x) && !(x === ">" && /[=-]$/.test(c)) && d--, x === "," && !d ? (c.trim() && out.push(c), c = "") : c += x;
  return out;
}, strip = (v) => String(v).replace(/^["'`]|["'`]$/g, ""), lit = (v) => /^["'`]/.test(v) ? `\u201C${short(strip(v), 36)}\u201D` : v.replace(/_/g, ""), wordsApart = (a, b) => {
  let i = 0;
  for (; i < a.length && a[i] === b[i]; ) i++;
  let at = Math.max(a.length, b.length) > 40 && i > 14 ? a.lastIndexOf(" ", i - 1) + 1 : 0, from = (s) => `\u201C${at ? "\u2026" : ""}${short(s.slice(at), 40)}\u201D`;
  return `${from(a)} is now ${from(b)}`;
}, stopsAt = (s) => /^\s*(?:unless|guard|assert\w*|require|invariant|ensure)\b/.test(s) ? "unless" : "when", firstOf = (s) => {
  let d = 0, q = "";
  for (let i = 0; i < s.length; i++) {
    let c = s[i];
    if (q)
      c === "\\" ? i++ : c === q && (q = "");
    else if (/["'`]/.test(c)) q = c;
    else if ("([{".includes(c)) d++;
    else if (")]}".includes(c)) d--;
    else if (c === "," && !d) return s.slice(0, i);
  }
  return s;
}, condition = (s) => {
  let whole = /^\s*(assert\w*\.\w+\(.*\));?\s*$/.exec(s);
  if (whole) return whole[1];
  let t = s.trim().replace(
    /^\}?\s*(?:else\s+)?(?:if|elif|unless|when|guard|assert\w*|require|invariant|ensure)\s*/,
    ""
  ), claims = stopsAt(s) === "unless";
  if (t.startsWith("(")) {
    let d = 0;
    for (let i = 0; i < t.length; i++) {
      if (t[i] === "(" && d++, t[i] === ")" && !--d) {
        if (/^\s*(?:and|or|&&|\|\||[=!<>]=?|[-+*/%]|is|in|not)(?![\w])/.test(t.slice(i + 1))) break;
        return claims ? firstOf(t.slice(1, i)) : t.slice(1, i);
      }
      if (i === t.length - 1) return `${t.slice(1).trim()} \u2026`;
    }
  }
  return /\($/.test(t) ? `${t}\u2026)` : (claims ? firstOf(t) : t).replace(/:\s*(?:return.*|raise.*)?$/, "").replace(/(?<!(?:\b(?:in|is|and|or|not)|[=<>(,&|])\s*)\s*\{.*$/, "").replace(/\s+else.*$/, "");
};
function sweeps(files) {
  let found = /* @__PURE__ */ new Map(), words = (s) => s.match(/[\w$]+|\s+|[^\w\s$]/g) || [];
  for (let f of files)
    if (!(f.binary || kindOf(f.p) === "made" || kindOf(f.p) === "docs"))
      for (let h of f.hunks) {
        let plus = h.rows.filter((r) => r.t === "+" && r.s.trim()), taken = /* @__PURE__ */ new Set();
        for (let a of h.rows)
          if (!(a.t !== "-" || !a.s.trim() || a.s.length > 400))
            for (let b of plus) {
              if (taken.has(b) || Math.abs(b.s.length - a.s.length) > 60) continue;
              let [x, y] = [words(a.s.trim()), words(b.s.trim())], i = 0;
              for (; i < x.length && x[i] === y[i]; ) i++;
              let j = 0;
              for (; j < x.length - i && j < y.length - i && x[x.length - 1 - j] === y[y.length - 1 - j]; )
                j++;
              let [o, n] = [x.slice(i, x.length - j), y.slice(i, y.length - j)];
              if (x.length - o.length < 2 || o.length > 7 || n.length > 7 || !o.length && !n.length)
                continue;
              let [from, to] = [o.join("").trim(), n.join("").trim()];
              if (!/[A-Za-z]{2}/.test(from + to) || /^["'`\d]/.test(from || to)) continue;
              taken.add(b);
              let key = `${from}\0${to}`;
              found.has(key) || found.set(key, { from, to, at: [] }), found.get(key).at.push({ p: f.p, line: b.b, a, b });
              break;
            }
      }
  return [...found.values()].filter((x) => x.at.length >= 4 && x.from && x.to).sort((a, b) => b.at.length - a.at.length).slice(0, 6);
}
var SIGN = /^(?:[<>]=?|[=!]==?|&&|\|\||\?\?|!|await|and|or|not|\+|-|\*|\/|%)$/, SIGNS = {
  "> >=": "The value itself counts now too.",
  "< <=": "The value itself counts now too.",
  ">= >": "The value itself no longer counts.",
  "<= <": "The value itself no longer counts.",
  "&& ||": "One of them is enough now, where it needed both.",
  "and or": "One of them is enough now, where it needed both.",
  "|| &&": "It needs both now, where one was enough.",
  "or and": "It needs both now, where one was enough.",
  "|| ??": "Zero and empty text are kept now.",
  "?? ||": "Zero and empty text now count as missing."
};
function lessAsked(a, b) {
  let [x, y] = [a.trim(), b.trim()];
  if (x.length <= y.length || x.length > 300 || /\|\||\bor\b|</.test(x)) return "";
  let i = 0;
  for (; i < y.length && x[i] === y[i]; ) i++;
  let j = 0;
  for (; j < y.length - i && x[x.length - 1 - j] === y[y.length - 1 - j]; ) j++;
  if (i + j < y.length) return "";
  for (let k = i; k >= 0 && k >= i - 6; k--) {
    let cut2 = x.slice(k, k + x.length - y.length);
    if (x.slice(0, k) + x.slice(k + cut2.length) !== y) continue;
    let m = /^\s*(?:&&|and\b)\s*(\S.*?)\s*$/.exec(cut2) || /^\s*(\S.*?)\s*(?:&&|\band)\s*$/.exec(cut2);
    if (m && !/&&|\band\b/.test(m[1]) && level(m[1])) return m[1];
  }
  return "";
}
var level = (s) => {
  let d = 0;
  for (let c of s)
    if ("([{".includes(c) && d++, ")]}".includes(c) && --d < 0) return !1;
  return !d && (s.match(/["'`]/g) || []).length % 2 === 0;
};
function signs(a, b) {
  let words = (s) => s.trim().match(/(["'`])(?:\\.|(?!\1).)*\1|[\w$]+|=>|[<>=!]=?=?|&&|\|\||\?\?|\?\.|[^\s\w]/g) || [], [x, y] = [words(a), words(b)];
  if (x.length < 3 || Math.abs(x.length - y.length) > 1) return null;
  let i = 0;
  for (; i < x.length && i < y.length && x[i] === y[i]; ) i++;
  let j = 0;
  for (; j < x.length - i && j < y.length - i && x[x.length - 1 - j] === y[y.length - 1 - j]; ) j++;
  let [o, n] = [x.slice(i, x.length - j), y.slice(i, y.length - j)];
  return o.length > 1 || n.length > 1 || !o.length && !n.length || ![...o, ...n].every((w) => SIGN.test(w)) || (!o.length || !n.length) && !/^(?:!|not|await)$/.test(o[0] || n[0]) || /^\s*<|^\s*import|=>\s*$/.test(a) && /[<>]/.test(`${o}${n}`) || /^[=!]==?$/.test(o[0] || "") && /^[=!]==?$/.test(n[0] || "") && o[0][0] === n[0][0] ? null : [o[0] || "", n[0] || ""];
}
var survives = (gone, r, now, fresh) => {
  let said2 = gone.filter((x) => x.a >= r.a && x.a - r.a <= 4).flatMap((x) => [...x.s.matchAll(/(["'`])((?:\\.|(?!\1).){9,})\1/g)].map((m) => m[2]));
  if (!said2.length || !fresh.length) return !1;
  let L = now.split(`
`);
  return said2.some(
    (t) => L.some(
      (l, i) => l.includes(t) && fresh.some(
        (x) => x.b <= i + 1 && i + 1 - x.b <= 7 && /\b(?:if|unless|guard|when|assert\w*|case|else)\b|&&|\|\||[<>]|\?/.test(x.s)
      )
    )
  );
}, movedTo = (check, checks) => {
  let names = (condition(check).match(/[A-Za-z_$][\w$]{5,}/g) || []).filter(
    (n) => !/^(?:typeof|instanceof|number|string|object|undefined|request|response|options|length)$/.test(
      n
    )
  );
  return names.length > 0 && checks.some((c) => names.some((n) => c.includes(n)) && alike(c, check) > 0.3);
}, asks = (check, body) => {
  let names = (condition(check).replace(/(["'`]).*?\1/g, "").match(/[A-Za-z_$][\w$]*(?:\??\.[A-Za-z_$][\w$]*)*/g) || []).filter(
    (n) => !/^(?:typeof|instanceof|in|not|and|or|is|null|undefined|true|false|None|True|False|nil|len|err|self|this)$/.test(
      n
    )
  ).map((n) => n.replace(/\?\./g, "."));
  return names.length ? body.split(`
`).some((l) => {
    let t = l.replace(/\?\./g, ".");
    return /\bif\b|\?|&&|\|\||\bunless\b|\bguard\b|\bwhile\b|\bassert|\bcase\b|\breturn\b.*[<>=!]=?/.test(
      t
    ) && names.every((n) => new RegExp(`(?<![\\w$.])${n.replace(/[.$]/g, "\\$&")}(?![\\w$])`).test(t));
  }) : !1;
};
function alike(a, b) {
  let w = (s) => s.match(/[\w$]+/g) || [], [x, y] = [w(a), w(b)];
  if (!x.length || !y.length) return 0;
  let bag = /* @__PURE__ */ new Map();
  for (let t of x) bag.set(t, (bag.get(t) || 0) + 1);
  let hit = 0;
  for (let t of y)
    bag.get(t) > 0 && (hit++, bag.set(t, bag.get(t) - 1));
  return 2 * hit / (x.length + y.length);
}

// plugin/src/story.mjs
var RISK = 56, TELL = 50, stem = (w) => w.replace(/(?:ies|ied)$/, "y").replace(/(?:ing|ed|es|s|ly|er)$/, "").replace(/(.)\1$/, "$1"), part = (s) => {
  let plain3 = ` ${say(s).replace(/[^a-z0-9.]+/g, " ")} `;
  return {
    low: s.toLowerCase(),
    plain: plain3,
    stems: new Set(
      plain3.split(" ").filter(Boolean).map((w) => stem(w.replace(/\.$/, "")))
    )
  };
};
function summary(text) {
  let t = String(text || "").slice(0, 2e4);
  if (t.replace(/\s/g, "").length < 24) return null;
  let parts = [];
  for (let line of t.split(`
`)) {
    let s = line.trim();
    if (s) {
      for (let one of s.split(/(?<=[a-z0-9)`*"'][.!?;])\s+(?=[A-Z*`"(\d-])/)) parts.push(part(one));
      /[.;]\s/.test(s) && s.length < 260 && parts.push(part(s));
    }
  }
  return { ...part(t), parts };
}
var has = (S, name) => {
  let n = String(name).toLowerCase();
  if (n.length < 3) return !1;
  if (S.low.indexOf(n) >= 0 && (!/^[\w$]+$/.test(n) || new RegExp(`(?<![\\w$])${n.replace(/\$/g, "\\$")}(?![\\w$])`).test(S.low)))
    return !0;
  let words = say(name).replace(/[^a-z0-9]+/g, " ").trim();
  return words.includes(" ") && S.plain.includes(` ${words} `);
}, asCode = (S, name) => {
  let n = String(name).toLowerCase();
  return /^[a-z]+$/.test(String(name)) ? new RegExp(
    `(?:[.:#/]|->)${n}(?![\\w-])|(?<![\\w-])${n}(?:\\(|\\.[a-z]{1,5}(?![\\w]))|\`[^\`\\n]*(?<![\\w-])${n}(?![\\w-])[^\`\\n]*\``
  ).test(S.low) : has(S, name);
}, hits = (S, words) => new Set(
  (words || []).map((w) => stem(String(w).toLowerCase())).filter((w) => w.length > 1 && !STOP.has(w) && S.stems.has(w))
).size, ABOUT = {
  "check-gone": /\b(?:remov|drop|delet|strip|skip|disabl|loosen|relax|bypass|gone|without|no longer|not? (?:check|need|requir)|instead of|replac|allow(?:s|ed)? (?:any|every|all)|anyone|everyone|turned off|took out|taken out|dead|unused|redundant|unreachable|unnecessary)/,
  "check-soft": /\b(?:instead|no longer|without|stop(?:s|ped)? (?:throw|rais|fail|error|reject)|rather than|fall(?:s|ing)? back|fallback|default|clamp|coerc|treat|warn|log|toler|lenient|ignor|remov|drop|replac|not? (?:throw|rais|fail|error|reject))/,
  check: /\b(?:check|guard|condition|validat|verif|permission|require|reject|refus|throw|allow|only|now|must|when|if|instead|unless|error|40\d)/,
  sign: /\b(?:condition|comparison|boundary|inclusive|exclusive|at least|at most|or more|or fewer|up to|invert|flip|revers|logic|operator|check|===?|!==?|>=|<=|&&|\|\||instead|await|wait|background|async|when|if|undefined|null|only)/,
  swallow: /\b(?:error|exception|fail|catch|ignor|swallow|silent|best[- ]effort|log|fallback|fall back)/,
  destroy: /\b(?:delet|remov|drop|clean|purg|wip|clear)/,
  secret: /\b(?:secret|key|token|password|credential|hard-?cod)/,
  unfinished: /\b(?:todo|placeholder|stub|mock|unfinish|not implement|later|for now|follow[- ]up|left|remaining|next)/,
  pattern: /\b(?:regex|regexp|pattern|match|valid|accept|reject|allow|pars)/,
  takes: /\b(?:argument|param|option|takes?\b|taking|needs?\b|accept|pass|signature|now|new|optional|require|add)/,
  gone: /\b(?:remov|drop|delet|gone|no longer|replac|moved|renam|dead|unused|inlin|merg|extract|split)/
};
function said(S, card2, beside = []) {
  let fact = card2.facts[0], bareFile = baseName(card2.p).replace(/\.[^.]+$/, ""), inFile = (P) => has(P, baseName(card2.p)) || asCode(P, bareFile), file = inFile(S) && !S.parts.some((P) => inFile(P) && beside.some((n) => asCode(P, n))), names = [card2.name, ...fact?.need || []].filter(
    (n) => n && String(n).length > 2 && !/^(?:default|exports|constructor|__init__|main|index)$/.test(n)
  );
  if (fact && /^test-/.test(fact.kind))
    return S.stems.has("test") && /\btests?\b[^.]{0,80}\b(?:updat|chang|adjust|fix|expect|remov|skip|disabl|delet|rewr|match|new|drop)|\b(?:updat|chang|adjust|fix|remov|skip|disabl|delet|rewr|drop|expect)\w*\b[^.]{0,80}\btests?\b/.test(
      S.low
    );
  if (fact && ["route", "setting", "outside", "package"].includes(fact.kind))
    return names.some((n) => has(S, n)) || S.parts.some((P) => hits(P, fact.words) >= Math.min(2, fact.words?.length || 9));
  if (fact?.num != null) {
    let num = String(fact.num).toLowerCase(), says = (P) => new RegExp(
      `(?<![\\w.])${num.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?:\\.0)?(?:ms|s|sec|secs|m|min|h|d|x|k|kb|mb|gb|px|%)?(?![\\w]|\\.\\d)`
    ).test(P.low.replace(/(\d)[,_](?=\d{3})/g, "$1")) || /^\d+000$/.test(num) && new RegExp(`(?<![\\w.])${num.slice(0, -3)}\\s*(?:s|k|sec)`).test(P.low);
    return S.parts.some((P) => says(P) && (names.some((n) => has(P, n)) || hits(P, fact.words) > 0)) || says(S) && names.some((n) => has(S, n));
  }
  let kind = !fact || card2.weight < RISK && fact.weight < RISK ? "" : fact.kind, risky = card2.weight >= RISK, near = [
    ...fact?.words || [],
    ...wordsIn(
      `${card2.peek?.was || ""} ${card2.peek?.now || ""} ${fact?.was || ""} ${fact?.now || ""}`
    )
  ];
  if (!risky)
    return names.some(
      (n) => asCode(S, n) || S.parts.some(
        (P) => has(P, n) && hits(
          P,
          near.filter((w) => w !== n.toLowerCase())
        ) > 0
      )
    ) || file || S.parts.some(
      (P) => hits(P, fact?.words) >= 2 || hits(P, say(card2.name || "").split(" ")) >= 2
    );
  let need = ABOUT[kind] || (card2.what === "gone" || card2.what === "renamed" || card2.status === "gone" ? ABOUT.gone : card2.what === "new" ? /./ : /\b(?:chang|updat|now|caller|call|argument|param|add|new|remov|renam|mov|rewr|refactor|split|extract)/), rare = [fact?.was, fact?.now].flatMap(rareNames).filter((n) => !names.includes(n)), own2 = [.../* @__PURE__ */ new Set([...fact?.words || [], ...say(card2.name || "").split(" ")])].filter(
    (w) => w && !GENERIC.has(w)
  ), numbers = (x) => new Set(String(x || "").match(/(?<![\w.])\d{3,}(?![\w.])/g) || []), bare = (x) => String(x).replace(/[\s`]/g, "").toLowerCase(), quoted = /^(?:check|sign)/.test(kind) ? [...String(card2.more || fact?.more || "").matchAll(/`([^`]+)`/g)].map((m) => bare(m[1])).filter((x) => x.length > 4 && /[^\w.$]/.test(x)) : [], on = (fact?.words || []).filter((w) => !GENERIC.has(w)), TOOK = /\b(?:remov|drop|delet|took out|taken out|got rid|stop(?:s|ped)?|no longer|gone)[^.;]{0,60}\b(?:checks?|guards?|validation|limit|requirement|block)\b|\b(?:check|guard|validation|limit|requirement)\b[^.;]{0,60}\b(?:remov|drop|delet|gone|taken out|no longer)/, old = numbers(fact?.was), fresh = kind === "check" ? [...numbers(fact.now)].filter((n) => !old.has(n)) : [];
  return S.parts.some((P) => {
    if (fresh.length && fresh.every((n2) => new RegExp(`(?<![\\w.])${n2}(?![\\w.])`).test(P.low)))
      return !0;
    if (!need.test(P.low)) return !1;
    if (quoted.some((q) => bare(P.low).includes(q)) || kind === "check-gone" && TOOK.test(P.low) && hits(P, on) >= 1 || rare.some((n2) => has(P, n2)) || kind === "pattern" && hits(P, fact.words) >= 2)
      return !0;
    let named = names.some((n2) => has(P, n2)), n = hits(P, own2);
    return named ? n >= 1 || kind === "check-gone" || kind === "check-soft" || !own2.length || !fact : n >= Math.max(2, Math.min(4, Math.ceil(own2.length * 0.6)));
  });
}
var GENERIC = new Set(
  "remove removed check checks drop dropped error errors catch ignore swallow silently fail throw raise todo placeholder stub mock unfinished implemented later await wait background async condition comparison boundary include inclusive invert flip logic operator exactly delete deletes clean cleanup secret key token regex regexp pattern match matching accept accepts reject allow allows valid validator validation loosen tighten name length value".split(
    " "
  )
);
function tell({ files, facts, read: read2, was, now, words = "" }) {
  let S = summary(words), byPath = new Map((facts?.files || []).map((f, i) => [f.p, { ...f, i }])), usedBy = /* @__PURE__ */ new Map();
  for (let f of facts?.files || [])
    for (let i of f.imp || []) {
      let t = facts.files[i]?.p;
      t && (usedBy.has(t) || usedBy.set(t, []), usedBy.get(t).push(f.p));
    }
  let touched = new Set(files.map((f) => f.p)), once = (make) => {
    let kept = /* @__PURE__ */ new Map();
    return (p) => (kept.has(p) || kept.set(p, make(p)), kept.get(p));
  }, text = once((p) => read2(p) || ""), flat = once((p) => text(p).length > 6e5 ? "" : mask(text(p), family(p) || "js")), bare = once((p) => flat(p) ? flat(p).split(`
`) : []), follows = /\.(?:[cm]?[jt]sx?|vue|svelte|astro|py|go)$/, places = (name, p, { call = !1, max = 40, gone = !1 } = {}) => {
    if (!/^[\w$]{3,}$/.test(name)) return [];
    let lang = byPath.get(p)?.lang, go2 = /\.go$/.test(p), pool = follows.test(p) && !go2 ? [.../* @__PURE__ */ new Set([p, ...usedBy.get(p) || []])] : (facts?.files || []).filter((f) => f.lang === lang && f.lang).map((f) => f.p).slice(0, 1500), rx = new RegExp(
      `(?<![\\w$])${name.replace(/\$/g, "\\$")}(?![\\w$])${call ? "\\s*(?:<[^>()]*>)?\\(" : ""}`
    ), def = new RegExp(
      `(?:function\\*?|def|func|fn|class|const|let|var|type|interface)\\s+(?:\\([^)]*\\)\\s*)?${name.replace(/\$/g, "\\$")}(?![\\w$])`
    ), out = [], esc = name.replace(/\$/g, "\\$"), loose = follows.test(p) && !go2;
    for (let q of pool) {
      if (!text(q).includes(name) || kindOf(q) === "made") continue;
      let L = bare(q);
      if (loose) {
        let whole = flat(q);
        if (q !== p) {
          let raw = text(q), named2 = new RegExp(
            `(?:import|export)\\s[^;]*?\\{[^}]*(?<![\\w$])${esc}(?![\\w$])[^}]*\\}|(?:const|let|var)\\s*\\{[^}]*(?<![\\w$])${esc}(?![\\w$])[^}]*\\}\\s*=\\s*(?:await\\s+)?(?:require|import)\\b|import\\s+${esc}(?![\\w$])|from\\s+[\\w.]+\\s+import\\s+(?:\\([^)]*|[^\\n]*)(?<![\\w$])${esc}(?![\\w$])`
          ).test(raw), through = /import\s*\*\s*as|=\s*(?:await\s+)?(?:require|import)\(|^\s*import\s+\w|^\s*from\s+[\w.]+\s+import\b/m.test(
            raw
          ) && new RegExp(`\\w\\.${esc}(?![\\w$])`).test(whole);
          if (!named2 && !through || named2 && !fromHere(raw, name, p)) continue;
        } else if (gone && (def.test(whole) || new RegExp(`(?<![\\w$.])${esc}\\s*=(?![=>])`).test(whole) || new RegExp(
          `\\([^()]*(?<![\\w$.])${esc}(?![\\w$])[^()]*\\)\\s*(?:=>|\\{)|(?<![\\w$])${esc}\\s*=>|[{,]\\s*${esc}\\s*[,}][^;]*=|import[^;]*(?<![\\w$])${esc}(?![\\w$])`
        ).test(whole)))
          continue;
      }
      for (let i = 0; i < L.length && out.length < max; i++)
        rx.test(L[i]) && !def.test(L[i]) && !(q === p && new RegExp(`\\.${esc}(?![\\w$])`).test(L[i]) && !new RegExp(`(?:this|self|exports)\\.${esc}`).test(L[i])) && !(gone && new RegExp(`(?<![\\w$?])${esc}\\s*:`).test(L[i])) && !/^\s*(?:import|from|export\s*\{)/.test(L[i]) && out.push({ p: q, line: i + 1 });
    }
    return out;
  }, named = (stemName, p) => {
    if (stemName.length < 3) return !0;
    let rx = new RegExp(
      `(?<![\\w-])${stemName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![\\w-])`
    );
    return (facts?.files || []).some(
      (x) => x.p !== p && text(x.p).includes(stemName) && kindOf(x.p) !== "made" && kindOf(x.p) !== "docs" && rx.test(text(x.p))
    );
  }, fromHere = (raw, name, p) => {
    let stemName = baseName(p).replace(/\.[^.]+$/, ""), up2 = p.split("/").at(-2) || "", rx = /\.py$/.test(p) ? /()()()()^[ \t]*from\s+([\w.]+)\s+import\s+(\([^)]*\)|[^\n]*)/gm : /(?:import|export)\s([^;]*?)\sfrom\s*["']([^"']+)["']|\{([^}]*)\}\s*=\s*(?:await\s+)?(?:require|import)\(\s*["']([^"']+)["']/g;
    for (let x of raw.matchAll(rx)) {
      let [list2, spec] = x[5] != null ? [x[6], x[5].replace(/\./g, "/")] : x[1] != null ? [x[1], x[2]] : [x[3], x[4]];
      if (!new RegExp(`(?<![\\w$])${name.replace(/\$/g, "\\$")}(?![\\w$])`).test(list2 || ""))
        continue;
      let end = String(spec).split("/").pop().replace(/\.[a-z]+$/i, "");
      return end === stemName || /^(index|__init__|mod)$/.test(stemName) && (end === up2 || end === "" || end === "." || end === "..");
    }
    return !1;
  }, speaks = (p) => /\.(?:[cm]?[jt]sx?|vue|svelte|astro)$/i.test(p) ? "js" : /\.(\w+)$/.exec(p)?.[1] || "", elsewhere = (name, p) => {
    let def = new RegExp(
      `(?:function\\*?|def|func|class|const|let|var|type|interface)\\s+(?:\\([^)]*\\)\\s*)?${name.replace(/\$/g, "\\$")}(?![\\w$])`
    );
    return (facts?.files || []).some(
      (f) => f.lang && f.p !== p && speaks(f.p) === speaks(p) && text(f.p).includes(name) && kindOf(f.p) !== "made" && def.test(flat(f.p))
    );
  }, sure = (s, p) => s.in || /#\d+$/.test(s.id) || s.name.length < 4 || !/\.(?:[cm]?[jt]sx?|vue|svelte|astro|py|go)$/.test(p) ? !1 : !elsewhere(s.name, p), cards = [], quiet = { test: 0, docs: 0, style: 0, made: 0, other: 0, config: 0 }, swept = /* @__PURE__ */ new Set();
  for (let w of sweeps(files)) {
    for (let x of w.at) swept.add(x.a), swept.add(x.b);
    let first = w.at.find((x) => kindOf(x.p) === "code") || w.at[0], where = [...new Set(w.at.map((x) => x.p))];
    cards.push({
      p: first.p,
      layer: byPath.get(first.p)?.layer || "support",
      kind: kindOf(first.p),
      status: "edited",
      what: "changed",
      name: w.to,
      title: `${code(w.from, 40)} became ${code(w.to, 40)} in ${plural(w.at.length, "place")}`,
      more: where.length > 1 ? `The same edit, across ${plural(where.length, "file")}.` : "",
      line: first.line,
      side: "now",
      weight: 38,
      facts: [
        {
          kind: "sweep",
          weight: 38,
          title: "",
          was: first.a.s,
          now: first.b.s,
          need: [w.to, w.from]
        }
      ],
      users: where.filter((p) => p !== first.p).slice(0, 40),
      sweep: !0,
      plus: 0,
      minus: 0
    });
  }
  let checks = files.filter((f) => kindOf(f.p) === "code").flatMap(
    (f) => f.hunks.flatMap(
      (h) => h.rows.filter(
        (r) => r.t === "+" && /^\s*(?:\}?\s*(?:else\s+)?if|elif|unless|guard|assert\w*|require|invariant)\b/.test(
          r.s
        )
      ).map((r) => r.s)
    )
  );
  for (let f of files) {
    let kind = kindOf(f.p);
    kind in quiet && quiet[kind]++;
    let { facts: list2, pieces } = readFile(f, was(f.from || f.p), now(f.p), swept, checks), mine = byPath.get(f.p), users = (usedBy.get(f.p) || []).filter((q) => kindOf(q) !== "test"), layer = mine?.layer || (kind === "code" ? "logic" : "support"), base2 = { p: f.p, layer, kind, status: f.status }, left = new Set(list2.filter((x) => !x.quiet));
    if (f.status === "added" && kind === "code") {
      let main = pieces.filter(
        (x) => x.s.kind !== "value" && x.s.kind !== "type" && x.s.name.length > 2 && !x.s.name.startsWith("__")
      ).map((x) => x.s.name), entry = mine?.entry || /(^|\/)(page|layout|route|index|main|app|_app|\+page|\+server|\+layout|middleware)\.[a-z]+$/i.test(
        f.p
      ) || /(^|\/)(pages|app|routes|api|scripts|bin|cmd|migrations?|functions|examples?|demos?|\.storybook|plugins?)\//.test(
        f.p
      ) || /\.config\.[a-z]+$|(^|\/)\.|rc\.[a-z]+$|setup/i.test(f.p), lost = follows.test(f.p) && !/\.go$/.test(f.p) && !entry && !(usedBy.get(f.p) || []).length && byPath.has(f.p) && !named(baseName(f.p).replace(/\.[^.]+$/, ""), f.p);
      cards.push({
        ...base2,
        what: "new",
        name: baseName(f.p),
        title: `New file: ${code(baseName(f.p))}`,
        more: lost ? "Nothing uses it yet, so it does nothing so far." : main.length ? `It adds ${main.slice(0, 3).map((n) => code(n, 40)).join(", ")}${main.length > 3 ? ` and ${main.length - 3} more` : ""}.` : "",
        line: 1,
        weight: (lost ? 57 : 30) + Math.min(12, f.plus / 25) + Math.min(8, users.length * 2),
        facts: [...left].sort((a, b) => b.weight - a.weight),
        users,
        lost,
        plus: f.plus,
        minus: 0
      });
      continue;
    }
    if (f.status === "gone" && kind === "code") {
      let bareName = f.p.replace(/\.[^./]+$/, ""), leads = (from, spec) => {
        let dir = from.split("/").slice(0, -1);
        for (let s of spec.split("/"))
          s === ".." ? dir.pop() : s !== "." && dir.push(s);
        let to = dir.join("/").replace(/\.[cm]?[jt]sx?$/, "");
        return to === bareName || `${to}/index` === bareName;
      }, still = (facts?.files || []).filter(
        (x) => x.p !== f.p && x.lang && [
          ...(read2(x.p) || "").slice(0, 4e4).matchAll(/(?:from|import|require\()\s*["'](\.{1,2}\/[^"']+)["']/g)
        ].some((m) => leads(x.p, m[1]))
      ).map((x) => x.p);
      cards.push({
        ...base2,
        what: "gone",
        name: baseName(f.p),
        title: `${code(baseName(f.p))} was deleted`,
        more: still.length ? `${plural(still.length, "file")} still ask${still.length === 1 ? "s" : ""} for it.` : "",
        line: 1,
        side: "was",
        weight: still.length ? 84 : 34,
        facts: [...left],
        users: still,
        plus: 0,
        minus: f.minus
      });
      continue;
    }
    let real = new Set(
      f.hunks.flatMap((h) => h.rows).filter((r) => r.t !== " " && r.s.trim() && !swept.has(r))
    ), only = (x) => x.what === "changed" && swept.size && ![...real].some(
      (r) => r.t === "+" ? r.b >= x.s.start && r.b <= x.s.end : r.a >= x.o.start && r.a <= x.o.end
    );
    for (let x of pieces) {
      if (only(x)) continue;
      let own2 = [...left].filter(
        (y) => y.side === "was" ? x.o && y.line >= x.o.start && y.line <= x.o.end : x.what !== "gone" && y.line >= x.s.start && y.line <= x.s.end
      );
      own2.forEach((y) => left.delete(y));
      let { s, what: what2 } = x, called = goesBy(s);
      if (what2 === "gone" && called !== s.name && !x.home && pieces.some((y) => y.what === "gone" && y.s.name === s.in))
        continue;
      let callers = kind === "test" || s.kind === "value" ? [] : places(s.name, f.p, { call: s.kind === "function", gone: what2 === "gone" }).filter(
        (q) => kindOf(q.p) !== "test"
      ), outside = [...new Set(callers.filter((q) => q.p !== f.p).map((q) => q.p))], weight2 = 0, title = "", more = "";
      if (what2 === "gone") {
        let still = kind === "test" || !sure(s, f.p) ? [] : callers;
        title = called === s.name || !x.home ? `${code(called)} is gone` : `${code(called)} has no ${code(s.name)} of its own now`, weight2 = s.kind === "value" || s.kind === "type" ? 14 : 26, still.length && (weight2 = 88, more = `${plural(still.length, "place")} still use${still.length === 1 ? "s" : ""} it: ${still.slice(0, 2).map((q) => code(`${baseName(q.p)}:${q.line}`)).join(", ")}.`), own2.length = 0;
      } else if (what2 === "renamed") {
        let still = kind === "test" || !sure(x.o, f.p) ? [] : places(x.o.name, f.p, { gone: !0 });
        title = `${code(x.o.name)} is now called ${code(s.name)}`, weight2 = 22, still.length && (weight2 = 86, more = `${plural(still.length, "place")} still use${still.length === 1 ? "s" : ""} the old name.`, x.behind = still);
      } else if (what2 === "new") {
        let set = s.kind === "value" && s.start === s.end && /=\s*(-?[\d_.]+|(["'`])[^"'`]{1,30}\2|true|false|True|False)\s*;?\s*$/.exec(
          now(f.p)?.split(`
`)[s.start - 1] || ""
        )?.[1];
        title = set ? `New: ${code(s.name)}, set to ${set.replace(/_/g, "")}` : x.form ? `${code(s.name)} handles one more case` : `New: ${code(s.name)}`, weight2 = set && kind === "code" ? 22 : s.kind === "value" ? 12 : s.kind === "type" ? 10 : 24 + Math.min(10, x.lines / 8), s.kind === "function" && kind === "code" && !callers.length && !/^(default|handler|main|setup|render|GET|POST|PUT|PATCH|DELETE|loader|action|metadata|generate\w+)$/.test(
          s.name
        ) && !s.in && follows.test(f.p) && !new RegExp("export|module\\.exports").test(now(f.p)?.split(`
`)[s.start - 1] || "") && !places(s.name, f.p).length && (more = "Nothing calls it yet.");
      } else
        title = `${code(called)} changed`, weight2 = s.kind === "value" ? 20 : s.kind === "type" ? 18 : 24 + Math.min(12, x.lines / 10);
      if (x.takes?.needs && callers.length && sure(s, f.p)) {
        let late = callers.filter((q) => {
          let line = (read2(q.p) || "").split(`
`).slice(q.line - 1, q.line + 7).join(`
`), n = argCount(line, s.name);
          return n != null && n < x.takes.owed && n <= x.takes.was.length;
        });
        late.length && (weight2 = Math.max(weight2, /\.py$/.test(f.p) ? 87 : 70), x.behind = late, more = `${plural(late.length, "place")} call${late.length === 1 ? "s" : ""} it without that: ${late.slice(0, 2).map((q) => code(`${baseName(q.p)}:${q.line}`)).join(", ")}.`);
      }
      kind === "test" && (weight2 = Math.min(weight2, 12)), own2.sort((a, b) => b.weight - a.weight);
      let wants = own2.find((o) => o.kind === "takes");
      if (x.behind && wants && own2[0] !== wants && own2[0].weight < RISK && own2[0].weight <= weight2 && own2.unshift(...own2.splice(own2.indexOf(wants), 1)), x.behind && wants && own2[0] !== wants && (own2.splice(own2.indexOf(wants), 1), cards.push({
        ...base2,
        what: "changed",
        of: s,
        name: s.name,
        title: wants.title,
        more,
        line: wants.line,
        side: wants.side,
        weight: weight2,
        facts: [wants],
        users: outside,
        behind: x.behind,
        plus: 0,
        minus: 0
      }), more = "", x.behind = void 0, weight2 = 0), s.kind === "value" && kind === "code") {
        let each = own2.filter((o) => o.kind === "value" && o.weight >= 50 && o.name !== s.name);
        if (each.length > 1)
          for (let o of each.slice(1))
            own2.splice(own2.indexOf(o), 1), cards.push({
              ...base2,
              what: "changed",
              name: o.name,
              title: o.title,
              more: o.more || "",
              line: o.line,
              side: o.side,
              weight: o.weight,
              facts: [o],
              users: outside,
              plus: 0,
              minus: 0
            });
      }
      if (s.kind === "function" && kind === "code" && own2.length > 1) {
        let lines2 = /* @__PURE__ */ new Set([own2[0].line]);
        for (let o of own2.slice(1)) {
          let loud = o.weight >= RISK && !lines2.has(o.line) && o.title !== own2[0].title, check = o.kind === "check-new" && own2[0].kind !== "check-new";
          !loud && !check || check && cards.some((c) => c.of === s && c.facts[0].kind === "check-new") || (lines2.add(o.line), own2.splice(own2.indexOf(o), 1), cards.push({
            ...base2,
            what: "changed",
            of: s,
            name: o.name || s.name,
            title: o.title,
            more: check ? stops([o, ...own2.filter((y) => y.kind === "check-new")]) : o.more || "",
            line: o.line,
            side: o.side,
            weight: o.weight,
            facts: [o],
            users: outside,
            plus: 0,
            minus: 0
          }));
        }
        own2[0].kind === "check-new" && (own2[0].more = stops(own2.filter((y) => y.kind === "check-new")));
      }
      let lead = own2[0];
      lead && lead.weight > weight2 ? (title = lead.title, more = [lead.more, x.behind ? more : ""].filter(Boolean).join(" ")) : lead?.kind === "takes" && x.behind && (title = lead.title), weight2 = Math.max(weight2, lead?.weight || 0) + Math.min(9, Math.log2(outside.length + 1) * 3);
      let mine2 = f.hunks.flatMap((h) => h.rows).filter(
        (r) => r.s.trim() && !swept.has(r) && (r.t === "+" ? what2 !== "gone" && r.b >= s.start && r.b <= s.end : r.t === "-" && x.o && r.a >= x.o.start && r.a <= x.o.end)
      ), [p1, m1] = [mine2.filter((r) => r.t === "+"), mine2.filter((r) => r.t === "-")];
      !more && !(lead && title === lead.title) && what2 === "changed" && (p1.length || m1.length) && (more = p1.length && m1.length ? `${plural(p1.length, "line")} new, ${m1.length} taken out.` : p1.length ? `${plural(p1.length, "new line")}.` : `${plural(m1.length, "line")} taken out.`);
      let old = was(f.from || f.p) || "", k0 = Math.max(
        0,
        p1.findIndex((r) => r.s.trim().length > 3 && !old.includes(r.s.trim()))
      ), peek = lead?.was != null || lead?.now != null ? void 0 : { was: what2 === "new" ? "" : some(m1), now: some(p1.slice(k0)) };
      cards.push({
        ...base2,
        what: what2,
        peek,
        name: s.name,
        title,
        more,
        line: lead && lead.weight >= 30 ? lead.line : what2 === "gone" ? s.start : firstTouched(f, s) || s.start,
        side: lead && lead.weight >= 30 ? lead.side : what2 === "gone" ? "was" : "now",
        from: s.start,
        to: s.end,
        weight: weight2,
        facts: own2,
        users: outside,
        behind: x.behind || (what2 === "gone" && weight2 > 80 ? callers : void 0),
        plus: 0,
        minus: 0
      });
    }
    for (let y of left)
      cards.push({
        ...base2,
        what: "changed",
        name: y.name || "",
        title: y.title,
        more: y.more || "",
        line: y.line,
        side: y.side,
        weight: y.weight + Math.min(6, Math.log2(users.length + 1) * 2),
        facts: [y],
        users: y.kind === "package" ? [] : users,
        plus: 0,
        minus: 0
      });
    let loose = kind === "code" && f.status === "edited" && !cards.some((c) => c.p === f.p && c.weight >= 20) ? [...real].filter(
      (r) => /\w/.test(r.s) && !/^\s*(?:import|from|#|\/\/|\*|\/\*|export\s*[{*]|use\b|using\b|require|package\b|["'])/.test(
        r.s
      ) && !pieces.some(
        (x) => r.t === "+" ? x.what !== "gone" && r.b >= x.s.start && r.b <= x.s.end : x.o && r.a >= x.o.start && r.a <= x.o.end
      )
    ) : [];
    if (loose.length >= 4 && family(f.p) && !comment(f, now(f.p) || "", was(f.from || f.p) || "") && cards.push({
      ...base2,
      what: "changed",
      name: baseName(f.p),
      title: `${code(baseName(f.p))} changed`,
      more: `${plural(f.plus, "line")} new, ${f.minus} taken out.`,
      peek: {
        was: some(loose.filter((r) => r.t === "-")),
        now: some(loose.filter((r) => r.t === "+"))
      },
      line: loose.find((r) => r.t === "+")?.b || f.hunks[0]?.newAt || 1,
      side: "now",
      weight: 22,
      facts: [],
      users,
      plus: f.plus,
      minus: f.minus
    }), !cards.some((c) => c.p === f.p || c.sweep && c.users.includes(f.p)) && f.plus + f.minus) {
      let only2 = kind === "code" && comment(f, now(f.p) || "", was(f.from || f.p) || "");
      cards.push({
        ...base2,
        what: f.status === "moved" && !f.plus ? "moved" : "changed",
        name: baseName(f.p),
        title: f.status === "moved" ? `${code(baseName(f.from))} moved to ${code(short(f.p, 50))}` : f.status === "gone" ? `${code(baseName(f.p))} was deleted` : f.status === "added" ? `New file: ${code(baseName(f.p))}` : only2 ? `Only comments or style changed in ${code(baseName(f.p))}` : `${code(baseName(f.p))} changed`,
        more: only2 || kind !== "code" || f.status !== "edited" ? "" : f.plus && f.minus ? `${plural(f.plus, "line")} new, ${f.minus} taken out.` : f.plus ? `${plural(f.plus, "new line")}.` : `${plural(f.minus, "line")} taken out.`,
        peek: only2 || kind !== "code" ? void 0 : {
          was: some(f.hunks.flatMap((k) => k.rows).filter((r) => r.t === "-" && r.s.trim())),
          now: some(f.hunks.flatMap((k) => k.rows).filter((r) => r.t === "+" && r.s.trim()))
        },
        line: f.hunks[0]?.newAt || 1,
        side: f.status === "gone" ? "was" : "now",
        weight: only2 ? 3 : { code: 22, config: 18, style: 9, test: 8, docs: 4, made: 1, other: 2 }[kind] ?? 2,
        facts: [],
        users: kind === "code" ? users : [],
        plus: f.plus,
        minus: f.minus
      });
    }
  }
  let merged = [], twins = /* @__PURE__ */ new Map();
  for (let c of cards.sort((a, b) => b.weight - a.weight)) {
    let lead = c.facts[0], key = lead && ["silenced", "unfinished", "words", "swallow", "package", "secret", "test-moved"].includes(
      lead.kind
    ) && c.weight === void 0 ? "" : lead && ["silenced", "unfinished", "swallow"].includes(lead.kind) ? lead.kind : lead?.kind === "value" ? `${lead.name}|${lead.title}` : "", t = key && twins.get(key);
    t ? (t.also ||= []).push({ p: c.p, line: c.line, title: c.title }) : (key && twins.set(key, c), merged.push(c));
  }
  merged.forEach((c, i) => {
    delete c.of, c.id = `c${i + 1}`, c.level = c.weight >= RISK ? "look" : c.weight >= 20 ? "main" : "small", c.said = S ? c.weight < 20 ? null : said(
      S,
      c,
      merged.filter((x) => x.p === c.p && x.name && x.name !== c.name && x.name.length > 2).map((x) => x.name)
    ) : null, c.also && (c.title += ` (${c.also.length + 1} places)`), c.weight = Math.round(c.weight);
  });
  let unsaid = merged.filter((c) => c.said === !1 && c.weight >= TELL), lines = files.reduce((n, f) => n + (kindOf(f.p) === "made" ? 0 : f.plus + f.minus), 0);
  return {
    cards: merged,
    look: merged.filter((c) => c.level === "look").length,
    unsaid: unsaid.map((c) => c.id),
    heard: !!S,
    totals: {
      files: files.length,
      lines,
      plus: files.reduce((n, f) => n + f.plus, 0),
      minus: files.reduce((n, f) => n + f.minus, 0),
      quiet
    },
    // every file that changed, and those that rely on one that changed
    touched: files.map((f) => ({
      p: f.p,
      from: f.from,
      status: f.status,
      plus: f.plus,
      minus: f.minus,
      kind: kindOf(f.p)
    })),
    ripple: [...new Set(merged.filter((c) => c.kind === "code").flatMap((c) => c.users || []))].filter((p) => !touched.has(p)).slice(0, 200)
  };
}
var stops = (list2) => {
  let all = [...new Map(list2.map((o) => [o.when, o.at])).entries()];
  return `It stops ${all.slice(0, 3).map(([w, at]) => `${at} ${code(w, all.length > 1 ? 50 : 70)}`).join(", or ")}${all.length > 3 ? `, or ${all.length - 3} more` : ""}.`;
}, some = (rows) => {
  let l = rows.slice(0, 5).map((r) => hide(r.s.slice(0, 160))), pad = Math.min(...l.map((s) => /^\s*/.exec(s)[0].length));
  return l.length ? l.map((s) => s.slice(pad)).join(`
`) + (rows.length > 5 ? `
\u2026 ${rows.length - 5} more` : "") : "";
}, firstTouched = (f, s) => {
  for (let h of f.hunks)
    for (let r of h.rows)
      if (r.t === "+" && r.b >= s.start && r.b <= s.end && r.s.trim()) return r.b;
  return 0;
}, quietOf = (s) => s.replace(/["'`]/g, "'").replace(/;/g, "").replace(/,(\s*[)\]}])/g, "$1").replace(/\s+/g, ""), comment = (f, now, was) => {
  if (quietOf(was) === quietOf(now)) return !0;
  let fam = family(f.p);
  if (!fam) return !1;
  let [a, b] = [mask(was, fam, !0), mask(now, fam, !0)];
  return a.replace(/\s+/g, "") === b.replace(/\s+/g, "");
};
function argCount(text, name) {
  let at = text.search(
    new RegExp(`(?<![\\w$])${name.replace(/\$/g, "\\$")}\\s*(?:<[^>()]*>)?\\(`)
  );
  if (at < 0) return null;
  let t = mask(text, "js"), i = t.indexOf("(", at), d = 0, n = 0, any = !1;
  for (; i < t.length; i++) {
    let c = t[i];
    if ("([{".includes(c)) {
      d++, d > 1 && (any = !0);
      continue;
    }
    if (")]}".includes(c)) {
      if (d--, !d)
        return any ? n + (/,\s*$/.test(t.slice(0, i)) ? 0 : 1) : 0;
      continue;
    }
    if (d === 1 && c === "," && n++, d === 1 && t.substr(i, 3) === "...") return null;
    d >= 1 && /\S/.test(text[i]) && (any = !0);
  }
  return null;
}
var TOLD = {
  turn: "your agent\u2019s summary",
  commit: "the commit message",
  branch: "the PR\u2019s description",
  commits: "the commit messages"
};
function headline(t, told = "turn") {
  let real = t.cards.filter((c) => c.level !== "small");
  if (!real.length) return "";
  let quiet = t.cards.find((c) => t.unsaid.includes(c.id)), plain3 = (s) => s.replace(/`/g, ""), n = plural(real.length, "change");
  if (quiet)
    return `${n}. ${t.unsaid.length} ${told === "turn" ? "your agent didn\u2019t mention" : `not in ${TOLD[told]}`}: ${plain3(quiet.title)}`;
  let top = t.cards[0];
  return top.level === "look" ? `${n}. Worth a look: ${plain3(top.title)}` : `${n}. The main one: ${plain3(top.title)}`;
}

// plugin/src/work.mjs
var coreNs = __toESM(require_atlas_core(), 1);

// src/atlas/catalog.js
var CATS = {
  frame: ["The frame", "The skeleton the whole app hangs on"],
  ui: ["Building blocks", "Ready-made pieces for screens"],
  style: ["Look & feel", "How it gets its colors, spacing and type"],
  state: ["Data on screen", "Keeps what you see in sync with the data"],
  api: ["Messaging", "How the parts send each other requests"],
  db: ["Memory", "Where things are remembered for later"],
  orm: ["Database translator", "Turns code into database questions"],
  auth: ["Logins", "Knowing who is who"],
  pay: ["Payments", "Taking money safely"],
  ai: ["AI", "Thinking, writing and seeing with models"],
  mail: ["Email & alerts", "Reaching people outside the app"],
  files: ["Files & media", "Storing uploads, images and video"],
  search: ["Search", "Finding things fast"],
  viz: ["Charts & maps", "Turning data into pictures"],
  check: ["Input checking", "Making sure data has the right shape"],
  sci: ["Number crunching", "Math on lots of data"],
  bot: ["Chat platforms", "Living inside other apps"],
  host: ["Home on the internet", "Where it runs for everyone else"],
  ci: ["Robots", "Jobs that run on every change"],
  test: ["Safety net", "Code that checks the code still works"],
  build: ["Workshop", "Turns source files into something runnable"],
  tidy: ["Tidiness", "Keeps the code consistent"],
  watch: ["Smoke alarm", "Spots crashes and tracks usage"],
  content: ["Content", "Where words and pages are written"]
}, E = (id, name, slug, cat, matchers, what2, when, alt = [], color) => ({
  id,
  name,
  slug,
  cat,
  m: matchers.split(" ").filter(Boolean),
  what: what2,
  when,
  alt,
  color
}), CATALOG = [
  // ------------------------------------------------------------ frames
  E(
    "next",
    "Next.js",
    "nextdotjs",
    "frame",
    "npm:next file:^next\\.config",
    "A React framework that handles pages, routing and the server in one project.",
    "you want one React project for both pages and server code, with fast first loads.",
    ["remix", "astro", "nuxt", "sveltekit", "vite"]
  ),
  E(
    "react",
    "React",
    "react",
    "ui",
    "npm:react",
    "Builds screens out of small reusable pieces called components.",
    "you want the biggest ecosystem and lots of people who know it.",
    ["vue", "svelte", "solid", "angular", "preact"]
  ),
  E(
    "vue",
    "Vue",
    "vuedotjs",
    "ui",
    "npm:vue",
    "A friendly way to build screens with templates that look like HTML.",
    "you want gentle learning and HTML-like templates.",
    ["react", "svelte", "angular"]
  ),
  E(
    "svelte",
    "Svelte",
    "svelte",
    "ui",
    "npm:svelte",
    "Builds screens with a compiler, so less code ships to the browser.",
    "you want tiny, fast pages and very little boilerplate.",
    ["react", "vue", "solid"]
  ),
  E(
    "solid",
    "SolidJS",
    "solid",
    "ui",
    "npm:solid-js",
    "React-like components that update only exactly what changed.",
    "you like React\u2019s style but want more speed.",
    ["react", "svelte"]
  ),
  E(
    "preact",
    "Preact",
    "preact",
    "ui",
    "npm:preact",
    "A 3 KB version of React.",
    "size matters more than ecosystem.",
    ["react", "solid"]
  ),
  E(
    "angular",
    "Angular",
    "angular",
    "frame",
    "npm:@angular/core",
    "A big all-in-one framework from Google with strong rules.",
    "a large team wants one official way to do everything.",
    ["react", "vue"]
  ),
  E(
    "nuxt",
    "Nuxt",
    "nuxt",
    "frame",
    "npm:nuxt",
    "Next.js, but for Vue.",
    "you love Vue and want pages plus a server.",
    ["next", "sveltekit"]
  ),
  E(
    "sveltekit",
    "SvelteKit",
    "svelte",
    "frame",
    "npm:@sveltejs/kit",
    "The full-app framework for Svelte.",
    "you want Svelte with routing and a server.",
    ["next", "nuxt", "astro"]
  ),
  E(
    "remix",
    "Remix",
    "remix",
    "frame",
    "npm:@remix-run/react npm:@remix-run/node",
    "A React framework built around web forms and loading data per page.",
    "you want web-standard forms and data loading.",
    ["next", "astro"]
  ),
  E(
    "astro",
    "Astro",
    "astro",
    "frame",
    "npm:astro",
    "Builds mostly-static sites that ship almost no JavaScript.",
    "it\u2019s a content site, blog or docs.",
    ["next", "gatsby", "hugo"]
  ),
  E(
    "gatsby",
    "Gatsby",
    "gatsby",
    "frame",
    "npm:gatsby",
    "Generates a static React site ahead of time.",
    "you have older React static sites.",
    ["astro", "next"]
  ),
  E(
    "hugo",
    "Hugo",
    "hugo",
    "frame",
    "file:^(hugo\\.toml|config\\.toml)$",
    "A very fast static site generator written in Go.",
    "you want a blog that builds in milliseconds.",
    ["astro", "jekyll"]
  ),
  E(
    "jekyll",
    "Jekyll",
    "jekyll",
    "frame",
    "gem:jekyll file:^_config\\.yml$",
    "Turns Markdown into a static site; GitHub Pages\u2019 default.",
    "you want a free blog on GitHub Pages.",
    ["hugo", "astro"]
  ),
  E(
    "vite",
    "Vite",
    "vite",
    "build",
    "npm:vite file:^vite\\.config",
    "A fast dev server and bundler: reloads instantly while you edit.",
    "you want instant reloads and a simple setup.",
    ["webpack", "esbuild", "next"]
  ),
  E(
    "express",
    "Express",
    "express",
    "frame",
    "npm:express",
    "A small, classic Node.js web server.",
    "you want a simple server everyone understands.",
    ["fastify", "hono", "nest", "koa"]
  ),
  E(
    "fastify",
    "Fastify",
    "fastify",
    "frame",
    "npm:fastify",
    "A Node.js web server focused on speed.",
    "you want Express-like code with more throughput.",
    ["express", "hono"]
  ),
  E(
    "hono",
    "Hono",
    "hono",
    "frame",
    "npm:hono",
    "A tiny web server that runs anywhere, including edge networks.",
    "you deploy to Cloudflare Workers or the edge.",
    ["express", "fastify"]
  ),
  E(
    "koa",
    "Koa",
    "koa",
    "frame",
    "npm:koa",
    "A minimal Node.js server from the Express team.",
    "you want something even smaller than Express.",
    ["express", "fastify"]
  ),
  E(
    "nest",
    "NestJS",
    "nestjs",
    "frame",
    "npm:@nestjs/core",
    "A structured Node.js server framework with strong conventions.",
    "a bigger team wants Angular-style structure on the server.",
    ["express", "fastify"]
  ),
  E(
    "electron",
    "Electron",
    "electron",
    "frame",
    "npm:electron",
    "Turns a website into a desktop app for Mac, Windows and Linux.",
    "you want one web codebase for desktop apps.",
    ["tauri"]
  ),
  E(
    "tauri",
    "Tauri",
    "tauri",
    "frame",
    "npm:@tauri-apps/api cargo:tauri",
    "Desktop apps with web UI and a small Rust core.",
    "you want much smaller, lighter desktop apps.",
    ["electron"]
  ),
  E(
    "expo",
    "Expo",
    "expo",
    "frame",
    "npm:expo",
    "Builds iPhone and Android apps with React.",
    "you want one React codebase for both phones.",
    ["flutter", "ionic"]
  ),
  E(
    "rn",
    "React Native",
    "react",
    "frame",
    "npm:react-native",
    "Phone apps with React components that become real native views.",
    "you know React and want a phone app.",
    ["flutter", "expo"]
  ),
  E(
    "ionic",
    "Ionic",
    "ionic",
    "frame",
    "npm:@ionic/core npm:@ionic/react",
    "Phone apps made from web pages in a native shell.",
    "you want to reuse a website as an app.",
    ["expo", "flutter"]
  ),
  E(
    "flutter",
    "Flutter",
    "flutter",
    "frame",
    "file:^pubspec\\.yaml$",
    "Google\u2019s toolkit for phone, web and desktop apps in Dart.",
    "you want pixel-identical apps everywhere.",
    ["rn", "expo"]
  ),
  E(
    "django",
    "Django",
    "django",
    "frame",
    "pip:django",
    "A batteries-included Python web framework: admin, logins, database and more.",
    "you want a full web app in Python fast.",
    ["flask", "fastapi", "rails"]
  ),
  E(
    "flask",
    "Flask",
    "flask",
    "frame",
    "pip:flask",
    "A tiny Python web framework you grow as needed.",
    "you want a small Python server with few rules.",
    ["fastapi", "django"]
  ),
  E(
    "fastapi",
    "FastAPI",
    "fastapi",
    "frame",
    "pip:fastapi",
    "A modern Python API server with automatic docs and type checking.",
    "you build an API in Python and want speed and docs for free.",
    ["flask", "django", "express"]
  ),
  E(
    "streamlit",
    "Streamlit",
    "streamlit",
    "frame",
    "pip:streamlit",
    "Turns a Python script into a web app with sliders and charts.",
    "you want a data app without writing any HTML.",
    ["gradio", "flask"]
  ),
  E(
    "gradio",
    "Gradio",
    "gradio",
    "frame",
    "pip:gradio",
    "Builds a web demo for a machine-learning model in a few lines.",
    "you want to show off a model quickly.",
    ["streamlit"]
  ),
  E(
    "rails",
    "Ruby on Rails",
    "rubyonrails",
    "frame",
    "gem:rails",
    "The classic full-stack framework in Ruby; convention over configuration.",
    "you want to build a whole product quickly with strong conventions.",
    ["django", "laravel"]
  ),
  E(
    "laravel",
    "Laravel",
    "laravel",
    "frame",
    "file:^artisan$",
    "A full-stack PHP framework with everything included.",
    "you work in PHP and want batteries included.",
    ["rails", "django"]
  ),
  E(
    "gin",
    "Gin",
    "gin",
    "frame",
    "go:github.com/gin-gonic/gin",
    "A fast web server framework for Go.",
    "you want a quick, compiled API server.",
    ["express", "fastapi"]
  ),
  E(
    "cobra",
    "Cobra",
    "",
    "frame",
    "go:github.com/spf13/cobra",
    "Builds command-line tools in Go, with commands, options and help text.",
    "you make a Go command-line tool.",
    ["click"],
    "#00add8"
  ),
  E(
    "bubbletea",
    "Bubble Tea",
    "",
    "ui",
    "go:github.com/charmbracelet/bubbletea go:charm.land/bubbletea",
    "Draws interactive screens inside a terminal window.",
    "your terminal tool needs lists, keys and live updates.",
    ["cobra"],
    "#d75f87"
  ),
  E(
    "phoenix",
    "Phoenix",
    "",
    "frame",
    "hex:phoenix",
    "A full web framework for Elixir, known for pages that update live.",
    "you want many people connected at once, in Elixir.",
    ["rails", "django"],
    "#fd4f00"
  ),
  E(
    "spring",
    "Spring",
    "spring",
    "frame",
    "file:(pom\\.xml|build\\.gradle)$",
    "The big enterprise framework for Java.",
    "you\u2019re in a Java shop with large systems.",
    ["nest", "django"]
  ),
  E(
    "htmx",
    "htmx",
    "htmx",
    "ui",
    "npm:htmx.org",
    "Adds interactivity with HTML attributes instead of JavaScript apps.",
    "you want snappy pages without a front-end framework.",
    ["react", "alpine"]
  ),
  E(
    "alpine",
    "Alpine.js",
    "alpinedotjs",
    "ui",
    "npm:alpinejs",
    "Sprinkles small interactions straight into HTML.",
    "you only need a little interactivity.",
    ["htmx", "vue"]
  ),
  E(
    "jquery",
    "jQuery",
    "jquery",
    "ui",
    "npm:jquery",
    "The classic helper for changing web pages.",
    "you maintain older sites.",
    ["react", "alpine"]
  ),
  E(
    "three",
    "three.js",
    "threedotjs",
    "ui",
    "npm:three",
    "Draws 3D graphics in the browser.",
    "you want 3D scenes on the web.",
    []
  ),
  E(
    "framer",
    "Framer Motion",
    "framer",
    "ui",
    "npm:framer-motion npm:motion",
    "Smooth animations for React components.",
    "you want physics-y, polished motion.",
    ["gsap"]
  ),
  E(
    "gsap",
    "GSAP",
    "greensock",
    "ui",
    "npm:gsap",
    "A powerful animation timeline for the web.",
    "you need complex, precisely timed animation.",
    ["framer"]
  ),
  E(
    "jinja",
    "Jinja",
    "jinja",
    "ui",
    "pip:jinja2",
    "Fills HTML templates with data to make pages.",
    "Python renders pages on the server.",
    ["react", "htmx"]
  ),
  E(
    "werkzeug",
    "Werkzeug",
    "",
    "frame",
    "pip:werkzeug",
    "The low-level toolkit for handling web requests in Python.",
    "you build your own Python web framework.",
    ["flask", "fastapi"],
    "#3b6ea5"
  ),
  E(
    "click",
    "Click",
    "",
    "frame",
    "pip:click",
    "Builds command-line tools with options and help text.",
    "you make a Python CLI.",
    ["typer"],
    "#4b5563"
  ),
  E(
    "typer",
    "Typer",
    "typer",
    "frame",
    "pip:typer",
    "Command-line tools from Python type hints.",
    "you want a CLI with almost no code.",
    ["click"]
  ),
  E(
    "uvicorn",
    "Uvicorn",
    "",
    "host",
    "pip:uvicorn",
    "A fast server that runs modern Python web apps.",
    "you run FastAPI or another async app.",
    ["gunicorn"],
    "#2c9b6e"
  ),
  E(
    "gunicorn",
    "Gunicorn",
    "gunicorn",
    "host",
    "pip:gunicorn",
    "Runs Python web apps with several worker processes.",
    "you deploy Flask or Django in production.",
    ["uvicorn"]
  ),
  E(
    "scrapy",
    "Scrapy",
    "scrapy",
    "api",
    "pip:scrapy",
    "Crawls websites and pulls data out of them.",
    "you scrape many pages.",
    ["bs4", "puppeteer"]
  ),
  E(
    "bs4",
    "Beautiful Soup",
    "",
    "api",
    "pip:beautifulsoup4 pip:bs4",
    "Reads HTML so code can pick data out of web pages.",
    "you scrape a few pages.",
    ["scrapy"],
    "#5b8c3a"
  ),
  E(
    "puppeteer",
    "Puppeteer",
    "puppeteer",
    "test",
    "npm:puppeteer",
    "Drives a real Chrome browser from code.",
    "you automate or screenshot web pages.",
    ["playwright", "selenium"]
  ),
  E(
    "selenium",
    "Selenium",
    "selenium",
    "test",
    "pip:selenium npm:selenium-webdriver",
    "The classic way to drive browsers from code.",
    "you need many browsers or older setups.",
    ["playwright"]
  ),
  E(
    "phaser",
    "Phaser",
    "",
    "ui",
    "npm:phaser",
    "A 2D game engine for the browser.",
    "you make browser games with sprites and physics.",
    ["pixi", "p5"],
    "#8a4fff"
  ),
  E(
    "pixi",
    "PixiJS",
    "",
    "ui",
    "npm:pixi.js",
    "Very fast 2D drawing in the browser.",
    "you draw lots of moving things.",
    ["phaser"],
    "#e72264"
  ),
  E(
    "p5",
    "p5.js",
    "p5dotjs",
    "ui",
    "npm:p5",
    "Creative coding: sketches, art and simple games.",
    "you\u2019re learning or making art.",
    ["phaser"]
  ),
  E(
    "pygame",
    "Pygame",
    "",
    "ui",
    "pip:pygame pip:pygame-ce",
    "Makes 2D games in Python.",
    "you learn games in Python.",
    ["godot"],
    "#3a7a3a"
  ),
  E(
    "godot",
    "Godot",
    "godotengine",
    "frame",
    "file:project\\.godot$",
    "A free, open game engine.",
    "you build a real 2D or 3D game.",
    ["pygame"]
  ),
  E(
    "arduino",
    "Arduino",
    "arduino",
    "frame",
    "file:\\.ino$",
    "Code that runs on small electronics boards.",
    "you program hardware.",
    []
  ),
  E(
    "chromeext",
    "Chrome extension",
    "googlechrome",
    "frame",
    "file:^(src/|extension/)?manifest\\.json$",
    "Adds features to the Chrome browser.",
    "you change how websites behave for yourself.",
    []
  ),
  E(
    "httpx",
    "HTTPX",
    "",
    "api",
    "pip:httpx",
    "Python web requests, with async support.",
    "Python code calls APIs concurrently.",
    ["requests"],
    "#3657a6"
  ),
  E(
    "dotenv",
    "dotenv",
    "dotenv",
    "build",
    "npm:dotenv pip:python-dotenv",
    "Loads secret settings from a .env file.",
    "you keep keys out of the code.",
    []
  ),
  E(
    "yarn",
    "Yarn",
    "yarn",
    "build",
    "file:^yarn\\.lock$",
    "A package installer for JavaScript.",
    "your team already uses it.",
    ["npm", "pnpm"]
  ),
  E(
    "swagger",
    "OpenAPI",
    "swagger",
    "api",
    "file:(openapi|swagger)\\.(ya?ml|json)$",
    "A written contract describing every API endpoint.",
    "others will call your API.",
    ["graphql"]
  ),
  E(
    "nginx",
    "nginx",
    "nginx",
    "host",
    "file:nginx\\.conf$ dock:nginx",
    "A web server that sits in front of apps.",
    "you serve files and route traffic yourself.",
    ["vercel"]
  ),
  // ------------------------------------------------------------ ui kits & style
  E(
    "tailwind",
    "Tailwind CSS",
    "tailwindcss",
    "style",
    "npm:tailwindcss npm:@tailwindcss/vite npm:@tailwindcss/postcss hex:tailwind file:^tailwind\\.config",
    "Styles things with short class names right in the markup.",
    "you want to style fast without writing separate CSS files.",
    ["sass", "styled", "cssmod"]
  ),
  E(
    "sass",
    "Sass",
    "sass",
    "style",
    "npm:sass npm:node-sass",
    "CSS with variables, nesting and helpers.",
    "you like classic CSS but want more power.",
    ["tailwind", "styled"]
  ),
  E(
    "styled",
    "styled-components",
    "styledcomponents",
    "style",
    "npm:styled-components",
    "Writes CSS inside JavaScript components.",
    "you want styles to live with each component.",
    ["tailwind", "sass"]
  ),
  E(
    "cssmod",
    "Plain CSS",
    "css",
    "style",
    "",
    "Regular stylesheets.",
    "you want zero dependencies and full control.",
    ["tailwind", "sass"]
  ),
  E(
    "postcss",
    "PostCSS",
    "postcss",
    "style",
    "npm:postcss file:^postcss\\.config",
    "Runs small plugins over CSS (often powering Tailwind).",
    "a tool like Tailwind needs it.",
    []
  ),
  E(
    "shadcn",
    "shadcn/ui",
    "shadcnui",
    "ui",
    "file:^components\\.json$",
    "Copy-paste React components built on Radix and Tailwind.",
    "you want good-looking components you fully own.",
    ["mui", "chakra", "radix"]
  ),
  E(
    "radix",
    "Radix UI",
    "radixui",
    "ui",
    "npm:@radix-ui/react-dialog npm:@radix-ui/react-slot npm:radix-ui",
    "Accessible, unstyled building blocks like menus and dialogs.",
    "you want accessibility handled and your own look.",
    ["headless", "mui"]
  ),
  E(
    "headless",
    "Headless UI",
    "headlessui",
    "ui",
    "npm:@headlessui/react",
    "Unstyled accessible components from the Tailwind team.",
    "you use Tailwind and want accessible menus.",
    ["radix"]
  ),
  E(
    "mui",
    "Material UI",
    "mui",
    "ui",
    "npm:@mui/material",
    "Google Material Design components for React.",
    "you want a complete, ready-made look.",
    ["chakra", "shadcn"]
  ),
  E(
    "chakra",
    "Chakra UI",
    "chakraui",
    "ui",
    "npm:@chakra-ui/react",
    "Friendly styled React components.",
    "you want quick, themeable components.",
    ["mui", "shadcn"]
  ),
  E(
    "bootstrap",
    "Bootstrap",
    "bootstrap",
    "style",
    "npm:bootstrap",
    "A classic grid and component kit for websites.",
    "you want a familiar look fast.",
    ["tailwind"]
  ),
  E(
    "lucide",
    "Lucide icons",
    "lucide",
    "ui",
    "npm:lucide-react npm:lucide",
    "A clean, open set of icons.",
    "you want consistent line icons.",
    []
  ),
  // ------------------------------------------------------------ data on screen / messaging
  E(
    "redux",
    "Redux",
    "redux",
    "state",
    "npm:redux npm:@reduxjs/toolkit",
    "One central store for all app data, changed by named actions.",
    "many screens share complex data.",
    ["zustand", "rquery"]
  ),
  E(
    "zustand",
    "Zustand",
    "",
    "state",
    "npm:zustand",
    "A tiny shared store for React data.",
    "you want shared state without ceremony.",
    ["redux", "jotai"],
    "#443e38"
  ),
  E(
    "jotai",
    "Jotai",
    "",
    "state",
    "npm:jotai",
    "Shared state as small independent atoms.",
    "you want fine-grained shared state.",
    ["zustand"],
    "#333"
  ),
  E(
    "rquery",
    "TanStack Query",
    "reactquery",
    "state",
    "npm:@tanstack/react-query npm:react-query",
    "Fetches server data and caches it so screens stay fresh.",
    "screens load data from an API.",
    ["swr", "redux"]
  ),
  E(
    "swr",
    "SWR",
    "swr",
    "state",
    "npm:swr",
    "Fetch data, show cached copy, refresh in the background.",
    "you want simple data fetching in React.",
    ["rquery"]
  ),
  E(
    "rrouter",
    "React Router",
    "reactrouter",
    "state",
    "npm:react-router npm:react-router-dom",
    "Decides which screen to show for each web address.",
    "you have a single-page React app.",
    ["next"]
  ),
  E(
    "trpc",
    "tRPC",
    "trpc",
    "api",
    "npm:@trpc/server npm:@trpc/client",
    "Call server functions from the front end with full type safety.",
    "front and back end are both TypeScript.",
    ["graphql", "rest"]
  ),
  E(
    "graphql",
    "GraphQL",
    "graphql",
    "api",
    "npm:graphql pip:graphene pip:strawberry-graphql",
    "A query language where the app asks for exactly the data it needs.",
    "many clients need different slices of data.",
    ["rest", "trpc"]
  ),
  E(
    "apollo",
    "Apollo",
    "apollographql",
    "api",
    "npm:@apollo/client npm:@apollo/server",
    "The popular toolkit for GraphQL.",
    "you use GraphQL.",
    ["graphql"]
  ),
  E(
    "rest",
    "REST + fetch",
    "json",
    "api",
    "",
    "Plain web requests that send and receive JSON.",
    "you want the simplest, most universal option.",
    ["graphql", "trpc"]
  ),
  E(
    "axios",
    "Axios",
    "axios",
    "api",
    "npm:axios",
    "A helper for making web requests.",
    "you want nicer errors and defaults than fetch.",
    ["rest"]
  ),
  E(
    "requests",
    "Requests",
    "python",
    "api",
    "pip:requests",
    "Python\u2019s friendly way to call websites and APIs.",
    "Python code needs to call an API.",
    []
  ),
  E(
    "socketio",
    "Socket.IO",
    "socketdotio",
    "api",
    "npm:socket.io npm:socket.io-client pip:python-socketio",
    "Keeps a live two-way connection for instant updates (chat, games).",
    "things must update live for everyone.",
    ["pusher", "supabase"]
  ),
  E(
    "pusher",
    "Pusher",
    "pusher",
    "api",
    "npm:pusher npm:pusher-js env:PUSHER_",
    "Hosted live messages so you don\u2019t run a socket server.",
    "you want live updates without a server.",
    ["socketio"]
  ),
  E(
    "celery",
    "Celery",
    "celery",
    "api",
    "pip:celery",
    "Runs slow jobs in the background in Python.",
    "work should happen later, not while the user waits.",
    ["redis"]
  ),
  E(
    "kafka",
    "Kafka",
    "apachekafka",
    "api",
    "npm:kafkajs pip:kafka-python dock:kafka",
    "A huge, durable stream of events between services.",
    "many services react to streams of events.",
    ["rabbit", "redis"]
  ),
  E(
    "rabbit",
    "RabbitMQ",
    "rabbitmq",
    "api",
    "npm:amqplib pip:pika dock:rabbitmq",
    "A post office for messages between services.",
    "services hand jobs to each other reliably.",
    ["kafka", "redis"]
  ),
  // ------------------------------------------------------------ memory
  E(
    "postgres",
    "PostgreSQL",
    "postgresql",
    "db",
    "npm:pg npm:postgres pip:psycopg2 pip:psycopg2-binary pip:psycopg pip:asyncpg dock:postgres prisma:postgresql env:POSTGRES",
    "A powerful, reliable database that stores data in tables.",
    "you want the safe default for almost any app.",
    ["mysql", "sqlite", "mongo", "supabase"]
  ),
  E(
    "mysql",
    "MySQL",
    "mysql",
    "db",
    "npm:mysql npm:mysql2 pip:mysqlclient pip:pymysql dock:mysql prisma:mysql",
    "A very common table database.",
    "your host or team already uses it.",
    ["postgres", "sqlite"]
  ),
  E(
    "sqlite",
    "SQLite",
    "sqlite",
    "db",
    "npm:sqlite3 npm:better-sqlite3 prisma:sqlite file:\\.(sqlite3?|db)$",
    "A whole database in a single file.",
    "it\u2019s small, local or a prototype.",
    ["postgres"]
  ),
  E(
    "mongo",
    "MongoDB",
    "mongodb",
    "db",
    "npm:mongodb pip:pymongo pip:motor dock:mongo prisma:mongodb env:MONGO",
    "Stores data as flexible JSON-like documents.",
    "data shapes change a lot or are deeply nested.",
    ["postgres", "firebase"]
  ),
  E(
    "redis",
    "Redis",
    "redis",
    "db",
    "npm:redis npm:ioredis npm:@upstash/redis pip:redis dock:redis env:REDIS env:UPSTASH",
    "Super-fast memory for caches, counters and queues.",
    "something must be fast or temporary.",
    ["postgres"]
  ),
  E(
    "supabase",
    "Supabase",
    "supabase",
    "db",
    "npm:@supabase/supabase-js npm:@supabase/ssr pip:supabase env:SUPABASE file:^supabase/",
    "Hosted Postgres plus logins, file storage and live updates.",
    "you want a full backend without running servers.",
    ["firebase", "postgres", "convex"]
  ),
  E(
    "firebase",
    "Firebase",
    "firebase",
    "db",
    "npm:firebase npm:firebase-admin pip:firebase-admin file:^firebase\\.json$ env:FIREBASE",
    "Google\u2019s hosted backend: live database, logins, hosting.",
    "you want real-time data and logins with no server.",
    ["supabase", "convex"]
  ),
  E(
    "convex",
    "Convex",
    "convex",
    "db",
    "npm:convex file:^convex/",
    "A hosted reactive database where queries update live.",
    "you want live data with TypeScript everywhere.",
    ["supabase", "firebase"]
  ),
  E(
    "neon",
    "Neon",
    "neon",
    "db",
    "npm:@neondatabase/serverless",
    "Serverless Postgres that scales to zero.",
    "you want Postgres that\u2019s cheap when idle.",
    ["supabase", "postgres"]
  ),
  E(
    "planetscale",
    "PlanetScale",
    "planetscale",
    "db",
    "npm:@planetscale/database",
    "Hosted MySQL built for scale.",
    "you want MySQL with branching and scale.",
    ["neon"]
  ),
  E(
    "prisma",
    "Prisma",
    "prisma",
    "orm",
    "npm:prisma npm:@prisma/client file:schema\\.prisma$",
    "Describes your data in one schema file and gives typed queries.",
    "you want a readable schema and typed queries.",
    ["drizzle", "typeorm", "sequelize"]
  ),
  E(
    "drizzle",
    "Drizzle",
    "drizzle",
    "orm",
    "npm:drizzle-orm",
    "Typed SQL in TypeScript, close to the metal.",
    "you want SQL-like code with types and speed.",
    ["prisma"]
  ),
  E(
    "mongoose",
    "Mongoose",
    "mongoose",
    "orm",
    "npm:mongoose",
    "Gives MongoDB documents a shape and rules.",
    "you use MongoDB and want structure.",
    ["prisma"]
  ),
  E(
    "sequelize",
    "Sequelize",
    "sequelize",
    "orm",
    "npm:sequelize",
    "An older, popular Node.js database helper.",
    "you maintain older Node apps.",
    ["prisma", "drizzle"]
  ),
  E(
    "typeorm",
    "TypeORM",
    "typeorm",
    "orm",
    "npm:typeorm",
    "Database tables as TypeScript classes.",
    "you like class-based models.",
    ["prisma", "drizzle"]
  ),
  E(
    "sqlalchemy",
    "SQLAlchemy",
    "sqlalchemy",
    "orm",
    "pip:sqlalchemy pip:flask-sqlalchemy pip:sqlmodel",
    "Python\u2019s main way to talk to databases.",
    "Python code needs a database.",
    ["djangoorm"]
  ),
  E(
    "djangoorm",
    "Django ORM",
    "django",
    "orm",
    "",
    "Django\u2019s built-in database models.",
    "you\u2019re already in Django.",
    ["sqlalchemy"]
  ),
  // ------------------------------------------------------------ logins / money / AI
  E(
    "nextauth",
    "Auth.js",
    "",
    "auth",
    "npm:next-auth npm:@auth/core env:NEXTAUTH env:AUTH_SECRET",
    "Adds sign-in with Google, GitHub, email and more to Next.js.",
    "you want free, self-hosted logins in Next.js.",
    ["clerk", "supabase", "betterauth"],
    "#7c5cff"
  ),
  E(
    "clerk",
    "Clerk",
    "clerk",
    "auth",
    "npm:@clerk/nextjs npm:@clerk/clerk-react npm:@clerk/express env:CLERK",
    "Hosted logins with ready-made sign-in screens.",
    "you want polished logins in minutes.",
    ["nextauth", "auth0", "supabase"]
  ),
  E(
    "auth0",
    "Auth0",
    "auth0",
    "auth",
    "npm:@auth0/nextjs-auth0 npm:auth0 env:AUTH0",
    "Enterprise hosted logins.",
    "companies need single sign-on and compliance.",
    ["clerk"]
  ),
  E(
    "betterauth",
    "Better Auth",
    "betterauth",
    "auth",
    "npm:better-auth",
    "A modern self-hosted TypeScript login library.",
    "you want logins in your own database.",
    ["nextauth", "clerk"]
  ),
  E(
    "passport",
    "Passport",
    "passport",
    "auth",
    "npm:passport",
    "Classic login strategies for Express.",
    "you have an Express server.",
    ["nextauth"]
  ),
  E(
    "jwt",
    "JSON Web Tokens",
    "jsonwebtokens",
    "auth",
    "npm:jsonwebtoken npm:jose pip:pyjwt",
    "Signed tickets that prove who you are on each request.",
    "servers must verify users without a session store.",
    []
  ),
  E(
    "stripe",
    "Stripe",
    "stripe",
    "pay",
    "npm:stripe npm:@stripe/stripe-js pip:stripe env:STRIPE",
    "Takes card payments and subscriptions safely.",
    "you charge money online.",
    ["lemon", "paypal"]
  ),
  E(
    "lemon",
    "Lemon Squeezy",
    "lemonsqueezy",
    "pay",
    "npm:@lemonsqueezy/lemonsqueezy.js env:LEMON",
    "Sells software and handles sales tax for you.",
    "you sell digital products worldwide.",
    ["stripe"]
  ),
  E(
    "paypal",
    "PayPal",
    "paypal",
    "pay",
    "npm:@paypal/react-paypal-js env:PAYPAL",
    "Pay with a PayPal account.",
    "your buyers expect PayPal.",
    ["stripe"]
  ),
  E(
    "openai",
    "OpenAI",
    "",
    "ai",
    "npm:openai pip:openai env:OPENAI",
    "Calls GPT models to write, chat and see.",
    "you want a strong general model with lots of examples.",
    ["anthropic", "aisdk", "ollama"],
    "#111111"
  ),
  E(
    "anthropic",
    "Anthropic",
    "anthropic",
    "ai",
    "npm:@anthropic-ai/sdk pip:anthropic env:ANTHROPIC",
    "Calls Claude models for writing, reasoning and code.",
    "you want careful, strong reasoning and long context.",
    ["openai", "aisdk"]
  ),
  E(
    "aisdk",
    "Vercel AI SDK",
    "vercel",
    "ai",
    "npm:ai npm:@ai-sdk/openai npm:@ai-sdk/anthropic",
    "One way to stream answers from any AI model into React.",
    "you want to switch models easily and stream to the UI.",
    ["openai", "langchain"]
  ),
  E(
    "langchain",
    "LangChain",
    "langchain",
    "ai",
    "npm:langchain npm:@langchain/core pip:langchain",
    "Chains model calls, tools and documents together.",
    "you build complex AI pipelines.",
    ["aisdk"]
  ),
  E(
    "hf",
    "Hugging Face",
    "huggingface",
    "ai",
    "pip:transformers npm:@huggingface/inference pip:huggingface-hub",
    "Open models you can download or call.",
    "you want open models you control.",
    ["openai", "ollama"]
  ),
  E(
    "ollama",
    "Ollama",
    "ollama",
    "ai",
    "npm:ollama pip:ollama",
    "Runs AI models on your own computer.",
    "privacy or cost means running models locally.",
    ["openai", "hf"]
  ),
  E(
    "pytorch",
    "PyTorch",
    "pytorch",
    "sci",
    "pip:torch",
    "Builds and trains neural networks.",
    "you research or train models.",
    ["tensorflow"]
  ),
  E(
    "tensorflow",
    "TensorFlow",
    "tensorflow",
    "sci",
    "pip:tensorflow npm:@tensorflow/tfjs",
    "Google\u2019s machine-learning library.",
    "you deploy models across many devices.",
    ["pytorch"]
  ),
  E(
    "sklearn",
    "scikit-learn",
    "scikitlearn",
    "sci",
    "pip:scikit-learn pip:sklearn",
    "Classic machine learning: predict, classify, cluster.",
    "you have tables of data and want predictions.",
    ["pytorch"]
  ),
  E(
    "numpy",
    "NumPy",
    "numpy",
    "sci",
    "pip:numpy",
    "Fast math on big lists of numbers.",
    "you do numeric work in Python.",
    []
  ),
  E(
    "pandas",
    "pandas",
    "pandas",
    "sci",
    "pip:pandas",
    "Spreadsheets in code: filter, group, join.",
    "you analyse tables of data.",
    ["numpy"]
  ),
  E(
    "jupyter",
    "Jupyter",
    "jupyter",
    "sci",
    "file:\\.ipynb$",
    "Notebooks that mix code, charts and notes.",
    "you explore data step by step.",
    []
  ),
  E(
    "opencv",
    "OpenCV",
    "opencv",
    "sci",
    "pip:opencv-python",
    "Computer vision: read and change images and video.",
    "you process camera images.",
    []
  ),
  // ------------------------------------------------------------ reach
  E(
    "resend",
    "Resend",
    "resend",
    "mail",
    "npm:resend env:RESEND",
    "Sends emails from code with a simple API.",
    "you send sign-up or receipt emails.",
    ["sendgrid", "nodemailer"]
  ),
  E(
    "sendgrid",
    "SendGrid",
    "",
    "mail",
    "npm:@sendgrid/mail env:SENDGRID",
    "Large-scale email sending.",
    "you send lots of email.",
    ["resend"],
    "#1a82e2"
  ),
  E(
    "nodemailer",
    "Nodemailer",
    "",
    "mail",
    "npm:nodemailer",
    "Sends email from Node.js through any mail server.",
    "you have your own mail server.",
    ["resend"],
    "#22b573"
  ),
  E(
    "twilio",
    "Twilio",
    "",
    "mail",
    "npm:twilio pip:twilio env:TWILIO",
    "Sends text messages and makes calls.",
    "you need SMS or phone calls.",
    [],
    "#f22f46"
  ),
  E(
    "discordjs",
    "Discord",
    "discord",
    "bot",
    "npm:discord.js pip:discord.py pip:discord pip:py-cord env:DISCORD",
    "Lets the code live inside Discord servers as a bot.",
    "your community is on Discord.",
    ["telegram", "slack"]
  ),
  E(
    "telegram",
    "Telegram",
    "telegram",
    "bot",
    "npm:telegraf npm:node-telegram-bot-api pip:python-telegram-bot pip:aiogram env:TELEGRAM",
    "A bot that chats inside Telegram.",
    "your users are on Telegram.",
    ["discordjs"]
  ),
  E(
    "slack",
    "Slack",
    "",
    "bot",
    "npm:@slack/bolt npm:@slack/web-api pip:slack-sdk pip:slack-bolt env:SLACK",
    "An app that lives in Slack workspaces.",
    "it\u2019s for teams at work.",
    ["discordjs"],
    "#4a154b"
  ),
  E(
    "cloudinary",
    "Cloudinary",
    "cloudinary",
    "files",
    "npm:cloudinary npm:next-cloudinary env:CLOUDINARY",
    "Stores images and resizes them on the fly.",
    "you show lots of user images.",
    ["s3", "uploadthing"]
  ),
  E(
    "s3",
    "Amazon S3",
    "",
    "files",
    "npm:@aws-sdk/client-s3 npm:aws-sdk pip:boto3 env:AWS_",
    "Amazon\u2019s huge, cheap file storage.",
    "you store lots of files reliably.",
    ["cloudinary", "supabase"],
    "#e25444"
  ),
  E(
    "uploadthing",
    "UploadThing",
    "",
    "files",
    "npm:uploadthing npm:@uploadthing/react env:UPLOADTHING",
    "File uploads for TypeScript apps, set up in minutes.",
    "you want uploads without AWS setup.",
    ["s3", "cloudinary"],
    "#e91515"
  ),
  E(
    "algolia",
    "Algolia",
    "algolia",
    "search",
    "npm:algoliasearch env:ALGOLIA",
    "Hosted search that answers as you type.",
    "search speed matters a lot.",
    ["meili", "elastic"]
  ),
  E(
    "meili",
    "Meilisearch",
    "meilisearch",
    "search",
    "npm:meilisearch pip:meilisearch dock:meilisearch",
    "Open-source instant search you can host.",
    "you want Algolia-like search you control.",
    ["algolia"]
  ),
  E(
    "elastic",
    "Elasticsearch",
    "elasticsearch",
    "search",
    "npm:@elastic/elasticsearch pip:elasticsearch dock:elasticsearch",
    "Heavy-duty search and log analysis.",
    "you search huge amounts of text or logs.",
    ["meili"]
  ),
  E(
    "d3",
    "D3",
    "d3",
    "viz",
    "npm:d3",
    "Builds any custom chart from data.",
    "you want unique, hand-crafted charts.",
    ["chartjs", "recharts"]
  ),
  E(
    "chartjs",
    "Chart.js",
    "chartdotjs",
    "viz",
    "npm:chart.js npm:react-chartjs-2",
    "Simple, pretty standard charts.",
    "you need common charts quickly.",
    ["d3", "recharts"]
  ),
  E(
    "recharts",
    "Recharts",
    "",
    "viz",
    "npm:recharts",
    "Charts as React components.",
    "you\u2019re in React and want quick charts.",
    ["chartjs", "d3"],
    "#22b5bf"
  ),
  E(
    "plotly",
    "Plotly",
    "plotly",
    "viz",
    "pip:plotly npm:plotly.js",
    "Interactive charts from Python or JS.",
    "you want zoomable charts from data code.",
    ["matplotlib"]
  ),
  E(
    "matplotlib",
    "Matplotlib",
    "",
    "viz",
    "pip:matplotlib",
    "Python\u2019s classic chart library.",
    "you need static charts in Python.",
    ["plotly"],
    "#11557c"
  ),
  E(
    "leaflet",
    "Leaflet",
    "leaflet",
    "viz",
    "npm:leaflet npm:react-leaflet",
    "Interactive maps, free and open.",
    "you need simple maps.",
    ["mapbox"]
  ),
  E(
    "mapbox",
    "Mapbox",
    "mapbox",
    "viz",
    "npm:mapbox-gl env:MAPBOX",
    "Beautiful, customizable maps.",
    "maps are central and must look great.",
    ["leaflet"]
  ),
  E(
    "zod",
    "Zod",
    "zod",
    "check",
    "npm:zod",
    "Describes the shape data must have and checks it.",
    "data arrives from users or APIs.",
    ["yup", "pydantic"]
  ),
  E(
    "yup",
    "Yup",
    "",
    "check",
    "npm:yup",
    "Checks form data.",
    "you validate forms.",
    ["zod"],
    "#2d6cdf"
  ),
  E(
    "pydantic",
    "Pydantic",
    "pydantic",
    "check",
    "pip:pydantic",
    "Python classes that check their own data.",
    "Python receives data from outside.",
    ["zod"]
  ),
  E(
    "rhf",
    "React Hook Form",
    "reacthookform",
    "state",
    "npm:react-hook-form",
    "Handles form inputs and errors in React.",
    "you have forms in React.",
    []
  ),
  E(
    "sanity",
    "Sanity",
    "sanity",
    "content",
    "npm:sanity npm:next-sanity npm:@sanity/client",
    "An editor where non-coders write the site\u2019s content.",
    "non-developers edit the content.",
    ["contentful", "mdx"]
  ),
  E(
    "contentful",
    "Contentful",
    "contentful",
    "content",
    "npm:contentful",
    "Hosted content editing for big sites.",
    "a big team manages content.",
    ["sanity"]
  ),
  E(
    "mdx",
    "MDX",
    "mdx",
    "content",
    "npm:@next/mdx npm:@mdx-js/react npm:next-mdx-remote file:\\.mdx$",
    "Markdown pages that can include components.",
    "developers write the content.",
    ["sanity"]
  ),
  // ------------------------------------------------------------ home, robots, safety net
  E(
    "vercel",
    "Vercel",
    "vercel",
    "host",
    "file:^vercel\\.json$ npm:@vercel/analytics npm:@vercel/og env:VERCEL",
    "Puts the site online with a link for every change.",
    "you use Next.js or want zero-setup deploys.",
    ["netlify", "cloudflare", "railway"]
  ),
  E(
    "netlify",
    "Netlify",
    "netlify",
    "host",
    "file:^netlify\\.toml$ file:^netlify/",
    "Hosts websites and small server functions.",
    "you have a static or Jamstack site.",
    ["vercel", "cloudflare"]
  ),
  E(
    "cloudflare",
    "Cloudflare",
    "cloudflare",
    "host",
    "file:^wrangler\\.(toml|jsonc?)$ npm:wrangler",
    "Runs code on servers all over the world, close to users.",
    "you want speed everywhere and low cost.",
    ["vercel", "netlify"]
  ),
  E(
    "fly",
    "Fly.io",
    "flydotio",
    "host",
    "file:^fly\\.toml$",
    "Runs app containers near users worldwide.",
    "you run a full server, close to users.",
    ["railway", "render"]
  ),
  E(
    "railway",
    "Railway",
    "railway",
    "host",
    "file:^railway\\.(json|toml)$",
    "Runs servers and databases with very little setup.",
    "you want a server and database fast.",
    ["render", "fly"]
  ),
  E(
    "render",
    "Render",
    "render",
    "host",
    "file:^render\\.yaml$",
    "Simple hosting for servers, sites and databases.",
    "you want Heroku-like simplicity.",
    ["railway", "fly"]
  ),
  E(
    "heroku",
    "Heroku",
    "",
    "host",
    "file:^Procfile$",
    "The original push-to-deploy server hosting.",
    "you maintain older deployments.",
    ["railway", "render"],
    "#430098"
  ),
  E(
    "docker",
    "Docker",
    "docker",
    "host",
    "file:(^|/)Dockerfile$ file:^(docker-)?compose\\.ya?ml$ file:^docker-compose",
    "Packs the app and everything it needs into a box that runs anywhere.",
    "it must run the same on every machine.",
    []
  ),
  E(
    "k8s",
    "Kubernetes",
    "kubernetes",
    "host",
    "file:(^|/)(k8s|helm|charts)/",
    "Runs and scales many containers automatically.",
    "you run many services at scale.",
    ["docker"]
  ),
  E(
    "ghpages",
    "GitHub Pages",
    "github",
    "host",
    "file:^CNAME$",
    "Free static hosting straight from the repo.",
    "it\u2019s a static site and you want it free.",
    ["vercel", "netlify"]
  ),
  E(
    "gha",
    "GitHub Actions",
    "githubactions",
    "ci",
    "file:^\\.github/workflows/",
    "Robots that test, build or deploy on every push.",
    "you want checks on every change.",
    []
  ),
  E(
    "jest",
    "Jest",
    "jest",
    "test",
    "npm:jest",
    "Runs automated tests for JavaScript.",
    "you test JavaScript code.",
    ["vitest"]
  ),
  E(
    "vitest",
    "Vitest",
    "vitest",
    "test",
    "npm:vitest",
    "A fast test runner that shares Vite\u2019s setup.",
    "you already use Vite.",
    ["jest"]
  ),
  E(
    "playwright",
    "Playwright",
    "",
    "test",
    "npm:@playwright/test npm:playwright pip:playwright",
    "A robot that clicks through the real app in a browser.",
    "you test whole user flows end to end.",
    ["cypress"],
    "#2ead33"
  ),
  E(
    "cypress",
    "Cypress",
    "cypress",
    "test",
    "npm:cypress",
    "End-to-end browser tests with a visual runner.",
    "you want to watch tests click around.",
    ["playwright"]
  ),
  E(
    "rtl",
    "Testing Library",
    "testinglibrary",
    "test",
    "npm:@testing-library/react npm:@testing-library/dom",
    "Tests components the way a user uses them.",
    "you test React components.",
    []
  ),
  E(
    "pytest",
    "pytest",
    "pytest",
    "test",
    "pip:pytest",
    "Python\u2019s favourite test runner.",
    "you test Python code.",
    []
  ),
  E(
    "storybook",
    "Storybook",
    "storybook",
    "test",
    "npm:storybook npm:@storybook/react",
    "A gallery of every component in isolation.",
    "a design system has many components.",
    []
  ),
  E(
    "ts",
    "TypeScript",
    "typescript",
    "build",
    "npm:typescript file:^tsconfig\\.json$",
    "JavaScript with types, so mistakes show up while you type.",
    "the project will grow or have many contributors.",
    []
  ),
  E(
    "webpack",
    "webpack",
    "webpack",
    "build",
    "npm:webpack file:^webpack\\.config",
    "The classic bundler that packs files for the browser.",
    "you maintain older or very custom setups.",
    ["vite", "esbuild"]
  ),
  E(
    "esbuild",
    "esbuild",
    "esbuild",
    "build",
    "npm:esbuild",
    "An extremely fast bundler written in Go.",
    "raw build speed matters.",
    ["vite"]
  ),
  E(
    "babel",
    "Babel",
    "babel",
    "build",
    "npm:@babel/core file:^\\.babelrc",
    "Rewrites new JavaScript so older browsers understand it.",
    "you support old browsers.",
    []
  ),
  E(
    "turbo",
    "Turborepo",
    "turborepo",
    "build",
    "npm:turbo file:^turbo\\.json$",
    "Runs builds across many packages in one repo, with caching.",
    "one repo holds many apps.",
    ["nx"]
  ),
  E(
    "nx",
    "Nx",
    "nx",
    "build",
    "npm:nx file:^nx\\.json$",
    "Tools for big multi-project repos.",
    "a large monorepo needs structure.",
    ["turbo"]
  ),
  E(
    "pnpm",
    "pnpm",
    "pnpm",
    "build",
    "file:^pnpm-lock\\.yaml$",
    "A fast, disk-saving package installer.",
    "you install packages a lot.",
    ["npm", "bun"]
  ),
  E(
    "bun",
    "Bun",
    "bun",
    "build",
    "file:^bun\\.lockb?$",
    "A fast all-in-one JavaScript runtime and installer.",
    "you want speed and fewer tools.",
    ["node", "pnpm"]
  ),
  E(
    "npm",
    "npm",
    "npm",
    "build",
    "file:^package-lock\\.json$",
    "Node\u2019s default package installer.",
    "you want the default.",
    ["pnpm", "bun"]
  ),
  E(
    "node",
    "Node.js",
    "nodedotjs",
    "build",
    "file:^package\\.json$",
    "Runs JavaScript outside the browser.",
    "the project uses JavaScript tools.",
    ["bun", "deno"]
  ),
  E(
    "deno",
    "Deno",
    "deno",
    "build",
    "file:^deno\\.jsonc?$",
    "A secure JavaScript and TypeScript runtime.",
    "you want TypeScript built in.",
    ["node", "bun"]
  ),
  E(
    "poetry",
    "Poetry",
    "poetry",
    "build",
    "file:^poetry\\.lock$",
    "Manages Python packages and versions.",
    "you want reproducible Python installs.",
    ["uv"]
  ),
  E(
    "uv",
    "uv",
    "uv",
    "build",
    "file:^uv\\.lock$",
    "A very fast Python package manager.",
    "you want Python installs in seconds.",
    ["poetry"]
  ),
  E(
    "eslint",
    "ESLint",
    "eslint",
    "tidy",
    "npm:eslint file:^(\\.eslintrc|eslint\\.config)",
    "Points out risky or messy JavaScript.",
    "you want consistent, safer code.",
    ["biome"]
  ),
  E(
    "prettier",
    "Prettier",
    "prettier",
    "tidy",
    "npm:prettier file:^\\.prettierrc",
    "Formats code automatically.",
    "you never want to argue about formatting.",
    ["biome"]
  ),
  E(
    "biome",
    "Biome",
    "biome",
    "tidy",
    "npm:@biomejs/biome file:^biome\\.jsonc?$",
    "Formatter and linter in one fast tool.",
    "you want ESLint + Prettier in one.",
    ["eslint"]
  ),
  E(
    "ruff",
    "Ruff",
    "ruff",
    "tidy",
    "pip:ruff file:^ruff\\.toml$",
    "An extremely fast Python linter.",
    "you want tidy Python.",
    []
  ),
  E(
    "sentry",
    "Sentry",
    "sentry",
    "watch",
    "npm:@sentry/nextjs npm:@sentry/react npm:@sentry/node pip:sentry-sdk env:SENTRY",
    "Catches crashes in production and shows you where.",
    "real users depend on it.",
    ["posthog"]
  ),
  E(
    "posthog",
    "PostHog",
    "posthog",
    "watch",
    "npm:posthog-js npm:posthog-node env:POSTHOG",
    "Tracks how people use the app.",
    "you want to understand usage.",
    ["ga", "vanalytics"]
  ),
  E(
    "ga",
    "Google Analytics",
    "googleanalytics",
    "watch",
    "npm:@next/third-parties npm:react-ga4 env:GA_",
    "Counts visitors and where they come from.",
    "you want free traffic stats.",
    ["posthog"]
  ),
  E(
    "vanalytics",
    "Vercel Analytics",
    "vercel",
    "watch",
    "npm:@vercel/analytics npm:@vercel/speed-insights",
    "Privacy-friendly visitor stats on Vercel.",
    "you host on Vercel.",
    ["posthog", "ga"]
  )
], BY_ID = Object.fromEntries(CATALOG.map((e) => [e.id, e])), LANGS = {
  TypeScript: {
    slug: "typescript",
    color: "#3178c6",
    why: "JavaScript with types. The editor catches mistakes before the app runs, which matters as projects grow.",
    alt: ["JavaScript", "Python", "Go"]
  },
  JavaScript: {
    slug: "javascript",
    color: "#f0c419",
    why: "The language of the web. It runs in every browser, and with Node it runs servers too.",
    alt: ["TypeScript", "Python"]
  },
  Python: {
    slug: "python",
    color: "#3776ab",
    why: "Reads almost like English and has the best libraries for data, AI and scripting.",
    alt: ["JavaScript", "Go", "Rust"]
  },
  Go: {
    slug: "go",
    color: "#00add8",
    why: "Simple, fast and great at servers that handle many requests at once.",
    alt: ["Rust", "Python", "TypeScript"]
  },
  Rust: {
    slug: "rust",
    color: "#c8553d",
    why: "As fast as C, but the compiler prevents whole classes of crashes.",
    alt: ["Go", "C++"]
  },
  Ruby: {
    slug: "ruby",
    color: "#cc342d",
    why: "Designed to make programmers happy; Rails makes web apps quick to build.",
    alt: ["Python", "JavaScript"]
  },
  PHP: {
    slug: "php",
    color: "#777bb4",
    why: "Powers a huge part of the web and is available on almost every host.",
    alt: ["JavaScript", "Python"]
  },
  Java: {
    slug: "",
    color: "#e76f00",
    why: "Battle-tested for large company systems and Android.",
    alt: ["Kotlin", "Go"]
  },
  Kotlin: {
    slug: "kotlin",
    color: "#7f52ff",
    why: "A modern, safer Java, the default for Android.",
    alt: ["Java", "Swift"]
  },
  Swift: {
    slug: "swift",
    color: "#f05138",
    why: "Apple\u2019s language for iPhone and Mac apps.",
    alt: ["Kotlin", "Dart"]
  },
  Dart: {
    slug: "dart",
    color: "#0175c2",
    why: "Flutter\u2019s language: one codebase for phones, web and desktop.",
    alt: ["TypeScript", "Kotlin"]
  },
  "C++": {
    slug: "cplusplus",
    color: "#00599c",
    why: "Maximum speed and control, used for games, browsers and engines.",
    alt: ["Rust", "C"]
  },
  C: {
    slug: "c",
    color: "#555555",
    why: "The bedrock language of operating systems and hardware.",
    alt: ["Rust", "C++"]
  },
  "C#": {
    slug: "",
    color: "#68217a",
    why: "Microsoft\u2019s main language, used for Windows apps and Unity games.",
    alt: ["Java", "TypeScript"]
  },
  HTML: { slug: "html5", color: "#e34f26", why: "The structure of every web page.", alt: [] },
  CSS: { slug: "css", color: "#663399", why: "How web pages look.", alt: [] },
  Vue: {
    slug: "vuedotjs",
    color: "#42b883",
    why: "Vue single-file components mix template, logic and style.",
    alt: []
  },
  Svelte: {
    slug: "svelte",
    color: "#ff3e00",
    why: "Svelte components compile to tiny JavaScript.",
    alt: []
  },
  Shell: {
    slug: "gnubash",
    color: "#4eaa25",
    why: "Small scripts that glue tools together.",
    alt: []
  },
  SQL: { slug: "", color: "#336791", why: "The language databases speak.", alt: [] },
  // (languages Bento reads files of but knows less about: a colour and one line, and no alternatives it can't vouch for)
  Nim: {
    slug: "",
    color: "#ffc200",
    why: "Compiles to C, so it runs fast, with syntax that reads like Python.",
    alt: []
  },
  Haskell: {
    slug: "",
    color: "#5e5086",
    why: "A purely functional language with a strict type system.",
    alt: []
  },
  OCaml: {
    slug: "",
    color: "#ef7a08",
    why: "A functional language with strong types, often used for compilers and tools.",
    alt: []
  },
  Erlang: {
    slug: "",
    color: "#b83998",
    why: "Built for systems that must keep running, like phone switches.",
    alt: []
  },
  Elixir: {
    slug: "",
    color: "#6e4a7e",
    why: "Runs on Erlang\u2019s machine, for systems that handle many things at once.",
    alt: []
  },
  Clojure: { slug: "", color: "#db5855", why: "A Lisp that runs on the Java machine.", alt: [] },
  "Objective-C": {
    slug: "",
    color: "#438eff",
    why: "Apple\u2019s language for Mac and iPhone apps before Swift.",
    alt: []
  },
  MATLAB: {
    slug: "",
    color: "#e16737",
    why: "A language for maths, science and engineering.",
    alt: []
  },
  "F#": { slug: "", color: "#b845fc", why: "A functional language for Microsoft\u2019s .NET.", alt: [] },
  Crystal: {
    slug: "",
    color: "#000100",
    why: "Ruby-like syntax that compiles to fast native code.",
    alt: []
  },
  Odin: {
    slug: "",
    color: "#60affe",
    why: "A simple systems language, an alternative to C.",
    alt: []
  },
  Gleam: {
    slug: "",
    color: "#ffaff3",
    why: "A typed functional language that runs on Erlang\u2019s machine or as JavaScript.",
    alt: []
  },
  Nix: {
    slug: "",
    color: "#7e7eff",
    why: "Describes how to build software and set up systems, the same way every time.",
    alt: []
  },
  Perl: {
    slug: "",
    color: "#0298c3",
    why: "A long-standing language for text processing and system scripts.",
    alt: []
  },
  Lua: {
    slug: "",
    color: "#000080",
    why: "A small language built to be embedded in other programs, such as games.",
    alt: []
  },
  R: { slug: "", color: "#198ce7", why: "A language for statistics and data analysis.", alt: [] },
  Julia: { slug: "", color: "#a270ba", why: "A fast language for numbers and science.", alt: [] },
  Scala: {
    slug: "",
    color: "#c22d40",
    why: "Functional and object-oriented, on the Java machine.",
    alt: []
  },
  Zig: { slug: "", color: "#ec915c", why: "A systems language that aims to replace C.", alt: [] },
  Fortran: {
    slug: "",
    color: "#4d41b1",
    why: "One of the oldest languages, still used for heavy number crunching.",
    alt: []
  },
  Solidity: {
    slug: "",
    color: "#aa6746",
    why: "The language of Ethereum smart contracts.",
    alt: []
  },
  Groovy: {
    slug: "",
    color: "#4298b8",
    why: "A scripting language for the Java machine, used by Gradle builds.",
    alt: []
  },
  Elm: { slug: "", color: "#60b5cc", why: "A functional language for web pages.", alt: [] },
  PureScript: {
    slug: "",
    color: "#1d222d",
    why: "A Haskell-like language that compiles to JavaScript.",
    alt: []
  },
  Racket: {
    slug: "",
    color: "#3c5caa",
    why: "A Lisp made for building languages and teaching.",
    alt: []
  },
  Scheme: { slug: "", color: "#1e4aec", why: "A small, classic Lisp.", alt: [] },
  Lisp: {
    slug: "",
    color: "#3fb68b",
    why: "One of the oldest language families, built from lists.",
    alt: []
  },
  "Emacs Lisp": {
    slug: "",
    color: "#c065db",
    why: "The language the Emacs editor is written and extended in.",
    alt: []
  },
  Haxe: {
    slug: "",
    color: "#df7900",
    why: "One language that compiles to many others, often used for games.",
    alt: []
  },
  PowerShell: {
    slug: "",
    color: "#012456",
    why: "Microsoft\u2019s shell for scripting Windows.",
    alt: []
  },
  "Visual Basic": {
    slug: "",
    color: "#945db7",
    why: "Microsoft\u2019s beginner-friendly language for Windows.",
    alt: []
  },
  Pascal: {
    slug: "",
    color: "#e3f171",
    why: "A classic teaching language, and Delphi\u2019s ancestor.",
    alt: []
  },
  Ada: {
    slug: "",
    color: "#02f88c",
    why: "Built for safety-critical systems like planes and trains.",
    alt: []
  },
  Assembly: {
    slug: "",
    color: "#6e4c13",
    why: "The processor\u2019s own instructions, written by hand.",
    alt: []
  },
  CUDA: { slug: "", color: "#3a4e3a", why: "Code that runs on NVIDIA graphics cards.", alt: [] },
  Mojo: { slug: "", color: "#ff4c1f", why: "Python-like syntax made for fast AI code.", alt: [] },
  CoffeeScript: { slug: "", color: "#244776", why: "A shorter way to write JavaScript.", alt: [] },
  Astro: {
    slug: "",
    color: "#ff5a03",
    why: "Astro components: mostly HTML, with JavaScript only where needed.",
    alt: []
  }
};

// src/atlas/analyze.js
var LAYERS = [
  ["ui", "What you see", "Screens, buttons and styles", "var(--accent)"],
  ["server", "Doors to the outside", "Where requests, commands and messages come in", "var(--sky)"],
  ["logic", "The brains", "Rules, helpers and the real work", "var(--violet)"],
  ["data", "Memory", "How things are shaped and stored", "var(--mint)"],
  ["support", "Backstage", "Settings, tests, docs and scripts", "var(--ink-4)"]
], LAYER = Object.fromEntries(LAYERS.map((l) => [l[0], l])), WORKSHOP = /* @__PURE__ */ new Set(["build", "tidy", "test", "ci"]), CAT_ORDER = Object.keys(CATS);
var norm = (s) => String(s).toLowerCase().replace(/_/g, "-"), RUN_AS_TOOL = new Set(
  "next angular nuxt sveltekit remix astro gatsby electron tauri expo rn ionic".split(" ")
), SIDE_PATH = /^(website|docs?|site|examples?|demos?|playground|benchmarks?)\//i;
function detectStack(facts) {
  let sig = facts.sig || {}, npm = sig.npm || {}, pip = new Set((sig.pip || []).map(norm)), pipDev = new Set((sig.pipDev || []).map(norm)), env2 = sig.env || [], extUse = /* @__PURE__ */ new Map();
  facts.files.forEach(
    (file, i) => file.sub !== "docs" && file.sub !== "tests" && !file.vendored && (file.ext || []).forEach((e) => {
      let k = norm(e);
      extUse.has(k) || extUse.set(k, []), extUse.get(k).push(i);
    })
  );
  let paths = facts.files.filter((f) => !f.vendored).map((f) => f.p), lines = (list2) => list2.reduce((n, f) => n + (f.lines || 0), 0), own2 = facts.files.filter((f) => f.lang && f.layer !== "support" && !f.vendored), py = own2.filter((f) => f.lang === "Python"), pyAside = own2.length > 0 && lines(py) < lines(own2) * 0.05, out = [];
  for (let e of CATALOG) {
    let ev = [], used = /* @__PURE__ */ new Set();
    for (let matcher of e.m) {
      let [kind, value] = [
        matcher.slice(0, matcher.indexOf(":")),
        matcher.slice(matcher.indexOf(":") + 1)
      ];
      if (kind === "npm")
        npm[value] && ev.push(npm[value].dev ? `${npm[value].where} (dev)` : npm[value].where), (extUse.get(norm(value)) || []).forEach((i) => used.add(i));
      else if (kind === "pip")
        pip.has(norm(value)) && ev.push(`Python requirements${pipDev.has(norm(value)) ? " (dev)" : ""}`), (extUse.get(norm(value)) || []).forEach((i) => used.add(i)), (extUse.get(norm(value).replace(/-python$|^python-|-py$|\.py$/g, "")) || []).forEach(
          (i) => used.add(i)
        );
      else if (kind === "go")
        (sig.go || []).some((g) => g === value || g.startsWith(`${value}/`)) && ev.push("go.mod");
      else if (kind === "hex")
        (sig.hex || []).includes(value) && ev.push("mix.exs");
      else if (kind === "gem")
        (sig.gem || []).includes(value) && ev.push("Gemfile");
      else if (kind === "cargo")
        (sig.cargo || []).includes(value) && ev.push("Cargo.toml");
      else if (kind === "env") {
        let hit = env2.find((x) => x.startsWith(value));
        hit && ev.push(`secret ${hit}`);
      } else if (kind === "dock")
        (sig.dock || []).some((d) => d.startsWith(value)) && ev.push("docker image");
      else if (kind === "prisma")
        (sig.prisma || []).includes(value) && ev.push("Prisma schema");
      else if (kind === "file") {
        let rx = new RegExp(value, "i"), hit = paths.find((p) => rx.test(p));
        hit && ev.push(hit);
      }
    }
    (ev.length || used.size) && out.push({
      ...e,
      evidence: [...new Set(ev)].slice(0, 3),
      used: [...used],
      dev: ev.length > 0 && ev.every((x) => /\(dev\)/.test(x))
    });
  }
  let ids = new Set(out.map((x) => x.id));
  ids.has("django") && out.push({ ...BY_ID.djangoorm, evidence: ["comes with Django"], used: [] });
  let css = !ids.has("tailwind") && !ids.has("sass") && !ids.has("styled") && facts.files.find(
    (f) => /\.css$/.test(f.p) && f.layer === "ui" && f.sub !== "docs" && f.sub !== "tests" && !f.vendored && !SIDE_PATH.test(f.p)
  );
  if (css && out.push({ ...BY_ID.cssmod, evidence: [css.p], used: [] }), ids.has("rn") || ids.has("expo")) {
    let r = out.find((x) => x.id === "react");
    r && (r.hideAsUi = !0);
  }
  if (ids.has("next") || ids.has("remix")) {
    let v = out.find((x) => x.id === "vite");
    v && !v.used.length && (v.cat = "build");
  }
  ids.has("supabase") && !ids.has("postgres") && out.push({ ...BY_ID.postgres, evidence: ["inside Supabase"], used: [] });
  for (let x of out)
    x.side = x.evidence.length > 0 && x.evidence.every((e) => SIDE_PATH.test(e)) && x.used.every((i) => SIDE_PATH.test(facts.files[i]?.p || "")) || pyAside && x.evidence.every((e) => e.startsWith("Python requirements")) && (x.evidence.length > 0 || x.used.length > 0) && x.used.every((i) => facts.files[i]?.lang === "Python");
  for (let x of out)
    x.workshop = x.side || WORKSHOP.has(x.cat) || x.dev && !RUN_AS_TOOL.has(x.id) && !x.used.length || // a command-line tool or a library runs on your computer: Docker and Kubernetes only pack it or run a side of it
    ["docker", "k8s"].includes(x.id) && ["cli", "lib"].includes(facts.kind);
  return out.sort(
    (a, b) => CAT_ORDER.indexOf(a.cat) - CAT_ORDER.indexOf(b.cat) || b.used.length - a.used.length
  ), out;
}
var GENERIC2 = /* @__PURE__ */ new Set([
  "index",
  "page",
  "route",
  "layout",
  "main",
  "__init__",
  "mod",
  "app",
  "default",
  "handler",
  "loading",
  "error",
  "template",
  "+page",
  "+layout",
  "+server",
  "view",
  "views"
]), PKG = /* @__PURE__ */ new Set(["index", "__init__", "mod", "__main__"]), dupes = /* @__PURE__ */ new Set();
function setDupes(files) {
  let counts = {};
  files.forEach((f) => {
    let b = f.p.split("/").pop().replace(/\.[^.]+$/, "");
    counts[b] = (counts[b] || 0) + 1;
  }), dupes = new Set(Object.keys(counts).filter((k) => counts[k] > 1));
}
function displayName(filePath) {
  let parts = filePath.split("/").map((x) => x.replace(/^\d{8,}_/, "")), file = parts.pop(), base2 = file.replace(/\.[^.]+$/, "").replace(/\.(test|spec|stories|d)$/, ""), low = base2.toLowerCase();
  if (parts.length && PKG.has(low)) {
    let dir = parts.pop();
    return /^\[.*\]$|^\(.*\)$/.test(dir) && parts.length && (dir = `${parts.pop()}/${dir}`), low === "__main__" ? `${dir} \u25B8 main` : `${dir}/${file}`;
  }
  if (parts.length && (GENERIC2.has(low) || dupes.has(base2))) {
    let dir = parts.pop();
    return /^\[.*\]$|^\(.*\)$/.test(dir) && parts.length && (dir = `${parts.pop()}/${dir}`), `${dir}/${base2}`;
  }
  return base2;
}
function guessRole(filePath) {
  let lowerPath = filePath.p.toLowerCase(), name = lowerPath.split("/").pop();
  if (filePath.sub === "tests") return "Automatic checks that the code still works";
  if (filePath.sub === "docs")
    return /readme/i.test(name) ? "The front page: what this project is and how to use it" : "Documentation or examples";
  if (name === "package.json") return "The shopping list: which packages it needs and its commands";
  if (/requirements.*\.txt|pyproject\.toml/.test(name)) return "Which Python packages it needs";
  if (/^dockerfile$/.test(name)) return "Instructions to pack the app into a container";
  if (/tsconfig/.test(name)) return "Settings for TypeScript";
  if (/\.config\.|rc$|rc\.json$/.test(name)) return "Settings for one of the tools";
  if (/\.github\/workflows/.test(lowerPath)) return "A robot job that runs on GitHub";
  if (filePath.sub === "config") return "Project settings";
  if (filePath.sub === "scripts") return "A helper script for developers";
  if (filePath.sub === "assets" || filePath.vendored) return "";
  if (/\.(css|scss|sass|less)$/.test(name))
    return /global|app|main|index/.test(name) ? "The site-wide styles" : "Styles for part of the page";
  if (/(^|\/)api\/.*route\.[jt]s$/.test(lowerPath))
    return `An API door at /${lowerPath.replace(/^.*?api\//, "api/").replace(/\/route\.[jt]s$/, "")}`;
  if (/(^|\/)layout\.[jt]sx?$/.test(lowerPath)) return "The frame every page sits inside";
  if (/(^|\/)page\.[jt]sx?$/.test(lowerPath) || /(^|\/)pages\//.test(lowerPath)) {
    let r = lowerPath.replace(/^.*?(app|pages)\//, "").replace(/\/?(page|index)\.[jt]sx?$/, "").replace(/\.[jt]sx?$/, "");
    return r ? `The screen at /${r}` : "The home screen";
  }
  return /components\/ui\//.test(lowerPath) ? `A reusable ${displayName(filePath.p).replace(/-/g, " ")} building block` : /components?\//.test(lowerPath) ? `A piece of the screen: ${displayName(filePath.p).replace(/[-_]/g, " ")}` : /\.(?:[cm]?[jt]sx?|vue|svelte)$/.test(lowerPath) && (/^use[A-Z-]/.test(filePath.p.split("/").pop()) || /(^|\/)hooks?\//.test(lowerPath)) ? "A reusable bit of screen behaviour" : /(^|[/_.-])(utils?|utilities|helpers?)([/_.-]|$)/.test(lowerPath) && filePath.used > 3 ? "Small helpers used all over the app" : /models?|schema/.test(lowerPath) && filePath.layer === "data" ? "Describes the shape of the stored data" : /migrations?/.test(lowerPath) ? "A change to the database structure" : /store|state/.test(lowerPath) ? "Keeps track of data the app shares" : /(^|[/_.-])(auth\w*|login|sign-?in)([/_.-]|$)/.test(lowerPath) ? "Handles logging in and who you are" : filePath.runBy ? `Run by the project\u2019s \u201C${filePath.runBy}\u201D script` : filePath.entry ? "Where the program starts" : "";
}
var READS_IMPORTS = /* @__PURE__ */ new Set([
  "TypeScript",
  "JavaScript",
  "Vue",
  "Svelte",
  "Astro",
  "Python",
  "Go"
]), MARKUP = /* @__PURE__ */ new Set(["HTML", "CSS", "Shell", "SQL"]), NOT_CODE = /* @__PURE__ */ new Set([
  "Jupyter Notebook",
  "SCSS",
  "Sass",
  "Less",
  "Stylus",
  "PostCSS",
  "Makefile",
  "CMake",
  "Meson",
  "M4",
  "Dockerfile",
  "Batchfile",
  "MDX",
  "Markdown",
  "TeX",
  "Roff",
  "Nunjucks",
  "Handlebars",
  "Jinja",
  "Liquid",
  "EJS",
  "Smarty",
  "Twig",
  "Pug"
]), GITHUB_ALIAS = {
  TSX: "TypeScript",
  JSX: "JavaScript",
  "Objective-C++": "Objective-C",
  "Common Lisp": "Lisp",
  Cuda: "CUDA",
  "Fortran Free Form": "Fortran",
  "Visual Basic .NET": "Visual Basic",
  PLpgSQL: "SQL",
  PLSQL: "SQL",
  TSQL: "SQL",
  "Vim Script": "Vim script"
};
function mainLanguage(facts, github) {
  let langs = Object.entries(facts.langs || {}).filter(([, n]) => n > 0).sort((a, b) => b[1] - a[1]), theirs = github ? GITHUB_ALIAS[github] || github : "", followed = langs.some(([l]) => READS_IMPORTS.has(l));
  return theirs && !followed && !langs.some(([l]) => l === theirs) && !MARKUP.has(theirs) && !NOT_CODE.has(theirs) && !(LANGS[theirs] && langs.some(([l]) => !MARKUP.has(l))) ? theirs : langs.find(([l]) => !MARKUP.has(l))?.[0] || langs[0]?.[0] || "";
}
var MONO_AREA = /^(apps|packages|libs|lib|services|crates|modules|plugins|extensions|projects|sdks)$/, areaOf = (p) => {
  let s = p.split("/");
  return s.length > 2 && MONO_AREA.test(s[0]) ? `${s[0]}/${s[1]}` : s.length > 1 ? s[0] : ".";
};

// src/atlas/structure.js
var own = (f) => !!f.lang && f.sub !== "docs" && f.sub !== "tests" && f.layer !== "support" && !f.vendored, HELPER = /^(index|main|mod|lib|utils?|_utils|helpers?|constants?|types?|typings?|errors?|exceptions?|globals?|compat|_compat|version|__version__|__init__|_types|_utils|_compat|internal|shared|polyfills?|env)$/, baseOf = (p) => (p.split("/").pop() || "").replace(/\.[^.]+$/, "").toLowerCase(), ATOM = /(^|\/)(components\/ui|ui\/primitives|primitives|icons?)\/|(^|\/)icons?\.[jt]sx?$/i, weight = (f) => {
  if ((f.lines || 0) < 25) return f.lines || 0;
  let w = (f.used || 0) * 1e3 + Math.min(f.lines || 0, 3e3);
  return HELPER.test(baseOf(f.p)) || ATOM.test(f.p) || /\.d\.ts$/.test(f.p) ? w / 12 : w;
}, reachFrom = (files, start2) => {
  let at = files.findIndex((f) => f.p === start2);
  if (at < 0) return /* @__PURE__ */ new Set();
  let seen = /* @__PURE__ */ new Set([at]), queue = [at];
  for (; queue.length; )
    for (let j of files[queue.pop()].imp || [])
      !seen.has(j) && own(files[j]) && (seen.add(j), queue.push(j));
  return new Set([...seen].map((j) => files[j].p));
}, plural2 = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
var ASIDE_AREA = /^(examples?|samples?|demos?|playgrounds?|sandbox|benchmarks?|bench|benchsuite|perf|profiling|e2e|integration|docs?|website|site|scripts?|devscripts|tools?|tooling|extras?|shell|contrib|deps|vendor|third[-_]?party|fuzz|tests?|test[-_]\w+|testing|fixtures?|templates?|ci|hack|misc|utils?|bin|bundle|packaging|release|install|build|dist)$/i, asideArea = (area) => area.split("/").some((seg) => ASIDE_AREA.test(seg));
function toolingOf(facts) {
  let out = /* @__PURE__ */ new Set(), scripts = facts.sig?.scripts || {};
  for (let [key, run2] of Object.entries(scripts))
    if (!/^(start|dev|serve|server|start:server|prepare|postinstall)$/.test(key))
      for (let m of String(run2).matchAll(
        /(?:^|\s)(?:node|tsx|ts-node|bun|deno run|python3?)\s+(?:-\S+\s+)*([\w./@-]+)|([\w./@-]+\.(?:[cm]?[jt]s|py))\b/g
      )) {
        let tok = (m[1] || m[2] || "").replace(/^\.\//, ""), p = [tok, `${tok}.js`, `${tok}.mjs`, `${tok}.ts`, `${tok}.py`].find(
          (x) => facts.files.some((f) => f.p === x)
        );
        if (!p) continue;
        for (let q of reachFrom(facts.files, p)) out.add(q);
        let dir = p.split("/").slice(0, -1).join("/");
        if (dir)
          for (let f of facts.files)
            f.p.startsWith(`${dir}/`) && !f.p.slice(dir.length + 1).includes("/") && out.add(f.p);
      }
  for (let e of entriesOf(facts).slice(0, 3))
    for (let q of reachFrom(facts.files, e.p)) out.delete(q);
  return out;
}
var entriesOf = (facts) => (facts.entries || []).filter((e) => e && e.p);
var mainFiles = (facts) => {
  let files = facts.files.filter(own), dirs = facts.mainPart ? [facts.mainPart, ...facts.family || []] : [], inPart = files.filter((f) => dirs.some((d) => f.p.startsWith(`${d}/`)));
  return inPart.length >= 3 ? inPart : files;
};
var TRACES = /* @__PURE__ */ new Set([...READS_IMPORTS, "Rust"]);
var TESTISH = /(^|[/_.-])(tests?|testutils?|testing|test_?helpers?|conftest|mocks?|fixtures?|stubs?)([/_.-]|$)/i, HEADER = /\.(h|hh|hpp|hxx)$/, GENERATED = /(^|[/_.-])(generated|autogen|gen)[/_.-]|_pb2?\.|\.pb\.|\.min\./i;
function guidedTour(facts) {
  let top = entriesOf(facts)[0];
  if (!top || !facts.files?.length) return [];
  let files = facts.files, byPath = new Map(files.map((f) => [f.p, f])), tooling = toolingOf(facts), fits = (f) => !!f && own(f) && !tooling.has(f.p) && !asideArea(areaOf(f.p)) && !TESTISH.test(f.p) && !/\.(css|scss|json|d\.ts|html?|sql)$/.test(f.p), works = (f) => (f.lines || 0) >= 40 && !HEADER.test(f.p) && !GENERATED.test(f.p) && (f.imp || []).length < Math.min(60, (f.lines || 0) * 0.25) && !HELPER.test(baseOf(f.p)) && !ATOM.test(f.p), steps = [], has2 = (p) => steps.some((s) => s.p === p), start2 = top.then && byPath.has(top.then) && top.then !== top.p ? top.then : top.p, lib = facts.kind === "lib", door = lib ? "where code that uses this comes in" : "the file that runs first", doorName = top.p.split("/").pop();
  steps.push(
    start2 !== top.p ? {
      p: start2,
      kind: "door",
      why: `Start here: ${doorName}, ${door}, hands straight on to this one.`,
      find: "main"
    } : {
      p: top.p,
      kind: "door",
      why: `Start here: ${door}.`,
      ...top.line ? { line: top.line } : {},
      find: "main"
    }
  );
  let reached = [...reachFrom(files, start2)].map((p) => byPath.get(p)).filter(fits), everything = mainFiles(facts).filter(fits), pick = (ok, by) => {
    let fit = (f) => !has2(f.p) && ok(f);
    return [...reached.some(fit) ? reached : everything].filter(fit).sort(by)[0];
  }, near = new Set(reached.map((f) => f.p)), hub = mainFiles(facts).filter((f) => fits(f) && !has2(f.p) && (f.used || 0) >= 2).filter((f) => !HELPER.test(baseOf(f.p)) && !ATOM.test(f.p)).sort(
    (a, b) => (b.used || 0) * (near.has(b.p) ? 1.5 : 1) - (a.used || 0) * (near.has(a.p) ? 1.5 : 1)
  )[0];
  hub && steps.push({
    p: hub.p,
    kind: "hub",
    why: `${plural2(hub.used || 0, "file")} lean on this one.`,
    find: "main"
  });
  let core2 = pick(
    (f) => works(f) && f.layer !== "data",
    (a, b) => (b.lines || 0) - (a.lines || 0)
  );
  core2 && steps.push({
    p: core2.p,
    kind: "core",
    why: `Most of the work is done here: ${plural2(core2.lines || 0, "line")}.`,
    find: "main"
  });
  let caller = lib || facts.kind === "monorepo" ? callerOf(facts, [top.p, start2]) : null, data = (reached.length >= 3 ? reached : everything).filter((f) => !has2(f.p) && f.layer === "data" && !HEADER.test(f.p)).sort((a, b) => weight(b) - weight(a))[0];
  return caller && (lib || !data) ? steps.push(caller) : data && steps.push({
    p: data.p,
    kind: "end",
    why: "Where things end up: what it keeps is read and written here.",
    find: "main"
  }), steps.length >= 3 ? steps.slice(0, 5) : [];
}
function callerOf(facts, doorPaths) {
  let files = facts.files, doors = new Set(
    doorPaths.map((p) => files.findIndex((f) => f.p === p)).filter((j) => j >= 0)
  ), EXAMPLE = /(^|\/)(examples?|samples?|demos?)\//i, caller = files.filter((f) => !!f.lang && !f.vendored && (f.imp || []).some((j) => doors.has(j))).filter((f) => EXAMPLE.test(f.p) || f.sub === "tests").filter((f) => !/\.(md|json|ya?ml|toml|css|html?)$/.test(f.p) && (f.lines || 0) >= 5).filter(
    (f) => !/(^|\/)(conftest\.py|(jest|vitest|test)?[-_.]?(setup|teardown)[^/]*)$/i.test(f.p)
  ).sort(
    (a, b) => (EXAMPLE.test(a.p) ? 0 : 1) - (EXAMPLE.test(b.p) ? 0 : 1) || (a.lines || 0) - (b.lines || 0)
  )[0];
  if (!caller) return null;
  let name = (p) => /^(__init__|index|mod|lib|main)$/i.test(baseOf(p)) ? p.split("/").slice(-2, -1)[0] || "" : baseOf(p), names = [
    facts.sig?.pkgName,
    String(facts.name || "").split("/").pop(),
    ...doorPaths.map(name)
  ].map((n) => String(n || "").replace(/^@[^/]+\//, "")).filter((n) => n && n !== "src");
  return {
    p: caller.p,
    kind: "caller",
    why: `Where it\u2019s used: this ${EXAMPLE.test(caller.p) ? "example" : "test"} calls on it.`,
    find: [...new Set(names)].join("|") || "import"
  };
}
function defLine(text, p, find = "main") {
  let lines = String(text || "").split(`
`), norm2 = (s) => String(s || "").toLowerCase().replace(/[^a-z0-9]/g, "");
  if (find && find !== "main") {
    let wants = find.split("|").map(norm2).filter(Boolean), at = lines.findIndex(
      (l) => /\b(import|require|from|use|include)\b/.test(l) && (wants.some((w) => norm2(l).includes(w)) || /require\(['"](\.\.?\/?)+['"]\)|from ['"](\.\.?\/?)+['"]/.test(l))
    );
    if (at >= 0) return at + 1;
    let any = lines.findIndex((l) => /^\s*(import|from|use|#include)\b|require\(/.test(l));
    return any >= 0 ? any + 1 : null;
  }
  let DEF = /^\s*(export\s+)?(default\s+)?(pub(\([^)]*\))?\s+)?(async\s+)?(static\s+)?(function\*?|class|def|func|fn|struct|enum|trait|interface|type|impl|const|let|var)\s+(\([^)]*\)\s*)?([A-Za-z_$][\w$]*)/, C_FN = /^(?:static\s+|inline\s+|extern\s+)*[A-Za-z_][\w\s*]*?[\s*]([A-Za-z_]\w*)\s*\([^;]*$/, cLike = /\.(c|cc|cpp|cxx|h|hpp)$/.test(p), defs = [];
  lines.forEach((l, i) => {
    let m = DEF.exec(l);
    if (!m) {
      let c = cLike && C_FN.exec(l);
      c && !/^(if|for|while|switch|return|else)$/.test(c[1]) && defs.push({
        at: i + 1,
        name: norm2(c[1]),
        raw: c[1],
        top: !0,
        exp: !/^static\b/.test(l),
        real: !0,
        kind: "function"
      });
      return;
    }
    let word = m[7];
    /^(const|let|var)$/.test(word) && !m[1] && !/=\s*(async\s+)?(function\b|class\b|\([^)]*\)\s*=>|[\w$]+\s*=>)/.test(l) || defs.push({
      at: i + 1,
      name: norm2(m[9]),
      raw: m[9],
      top: !/^\s/.test(l),
      exp: !!m[1] || /^\s*pub\b/.test(l),
      real: /^(function\*?|class|def|func|fn|struct|impl|const|let|var)$/.test(word),
      kind: word
    });
  });
  let open = (d) => d.top && !d.raw.startsWith("_"), base2 = norm2(baseOf(p).replace(/^(__init__|__main__|index|mod|lib)$/, "")), dir = norm2(p.split("/").slice(-2, -1)[0] || ""), named = (n) => n ? defs.find((d) => d.top && d.name === n) : void 0, dflt = lines.findIndex((l) => /^export default\b|^module\.exports\s*=/.test(l)), hit = named(base2) || named(dir) || (/^(main|app|cli|server|)$/.test(base2) ? named("main") : void 0) || (dflt >= 0 ? { at: dflt + 1 } : void 0) || defs.find((d) => open(d) && d.exp && d.real) || defs.find((d) => open(d) && /^(class|struct)$/.test(d.kind)) || defs.find((d) => open(d) && d.real) || defs.find((d) => d.top);
  return !hit || !base2 && !named(dir) && hit === defs.find((d) => d.top) ? base2 && hit?.at || null : hit.at;
}

// plugin/src/work.mjs
var core = (
  /** @type {any} */
  coreNs.default?.analyzeFiles ? coreNs.default : coreNs
), MAX = 4e5;
async function list(id, root) {
  let tree = await snapshot(id, root);
  return {
    tree,
    all: (await listAt(id, tree)).filter((p) => !p.split("/").some(core.skipName))
  };
}
var readAt = (root) => (p) => {
  try {
    let f = path3.join(root, p), real = fs3.realpathSync(f);
    if (!real.startsWith(fs3.realpathSync(root) + path3.sep)) return null;
    let st = fs3.statSync(real);
    return st.isFile() && st.size <= MAX ? fs3.readFileSync(real, "utf8") : null;
  } catch {
    return null;
  }
}, READ = /* @__PURE__ */ new Map();
async function read(id, root, at) {
  let { tree, all } = at || await list(id, root), have = READ.get(id);
  if (have?.tree === tree) return have;
  let saved = readJson(path3.join(folderOf(id), "read.json")), facts = saved?.tree === tree && saved.v === core.ANALYSIS_VERSION ? saved.facts : null;
  if (!facts) {
    let get = readAt(root);
    facts = core.analyzeFiles({
      all,
      read: get,
      size: (p) => {
        try {
          return fs3.statSync(path3.join(root, p)).size;
        } catch {
          return 0;
        }
      },
      root,
      name: path3.basename(root)
    }), delete facts.heads, writeJson(path3.join(folderOf(id), "read.json"), {
      tree,
      v: core.ANALYSIS_VERSION,
      facts
    });
  }
  let out = { tree, facts, all };
  for (READ.set(id, out); READ.size > 4; ) READ.delete(READ.keys().next().value);
  return out;
}
async function meet(root) {
  let p = touch(root);
  return await list(p.id, root), turnIds(p.id).length || await sinceCommit({ cwd: root }), p;
}
async function begin({ cwd, session, prompt = "", agent = "claude" }) {
  let root = rootOf(cwd);
  if (!root) return null;
  let p = touch(root), since = Date.now(), tree = await snapshot(p.id, root);
  if (justDone(p.id, session)?.at >= since) return p;
  let was = peekOpen(p.id, session), said2 = clean(prompt);
  if (was?.tree && was.tree !== tree && Date.now() - (was.seen || was.at) < 3 * 36e5) {
    let asked = !said2 || was.prompt?.endsWith(said2) ? was.prompt : [was.prompt, said2].filter(Boolean).join(" \u2026 ").slice(0, 600);
    return openTurn(p.id, session, { ...was, seen: Date.now(), prompt: asked }), p;
  }
  return openTurn(p.id, session, {
    at: Date.now(),
    tree,
    prompt: said2 || (was?.tree === tree ? was.prompt : ""),
    root,
    agent
  }), await keep(p.id, openRef(session), tree), p;
}
var openRef = (session) => `open-${String(session || "x").replace(/[^\w-]/g, "").slice(0, 40)}`, clean = (s) => {
  let t = String(s || "").replace(
    /<(system-reminder|command-\w+|local-command-\w+|pasted_content)[^>]*>[\s\S]*?<\/\1[^>]*>/g,
    " "
  ).replace(/\s+/g, " ").trim().slice(0, 600);
  return holdsSecret(t) ? hide(t) : t;
};
async function finish({ cwd, session, words = "" }) {
  let root = rootOf(cwd);
  if (!root) return null;
  let id = idOf(root), open = takeOpen(id, session);
  if (!open?.tree) return null;
  let at = await list(id, root);
  if (at.tree === open.tree) return null;
  let n = nextTurn(id), both = shared(id, session, open.at), t = await compare({
    id,
    root,
    a: open.tree,
    at,
    words: both ? "" : words,
    prompt: open.prompt,
    n,
    started: open.at
  });
  if (!t) return null;
  Object.assign(t, { session, agent: open.agent || "claude", shared: both }), both && (t.words = hide(String(words || "").slice(0, 4e3))), turn(id, 0)?.kind === "now" && dropTurn(id, 0), saveTurn(id, t), await keep(id, `a${n}`, open.tree), await keep(id, `b${n}`, at.tree);
  let p = touch(root, { turns: n });
  return (prune(id) || n % 20 === 0) && await tidy(
    id,
    turnIds(id).flatMap((k) => [`a${k}`, `b${k}`])
  ), { project: p, turn: t };
}
async function compare({
  id,
  root,
  a,
  at,
  b = at.tree,
  words,
  prompt,
  n,
  started: started2,
  kind = "turn",
  told = kind === "commit" ? "commit" : "turn"
}) {
  let files = (await diff(id, a, b)).filter(
    (f) => !f.p.split("/").some(core.skipName) || /^\.(github|env\.example)/.test(f.p)
  );
  if (!files.length) return null;
  let { facts } = await read(id, root, at), some2 = files.filter((f) => !f.binary && kindOf(f.p) !== "made").slice(0, 400), texts = await filesAt(
    id,
    some2.flatMap((f) => [
      [a, f.from || f.p],
      [b, f.p]
    ])
  ), was = new Map(some2.map((f, i) => [f.from || f.p, texts[i * 2]])), now = new Map(some2.map((f, i) => [f.p, texts[i * 2 + 1]])), get = readAt(root), story = tell({
    files,
    facts,
    read: (p) => now.get(p) ?? get(p),
    was: (p) => was.get(p) ?? null,
    now: (p) => now.get(p) ?? null,
    words
  });
  return writeJson(path3.join(folderOf(id), "mark.json"), skyline(facts.files)), {
    n,
    kind,
    at: Date.now(),
    took: started2 ? Date.now() - started2 : 0,
    prompt: prompt || "",
    words: hide(String(words || "").slice(0, 4e3)),
    a,
    b,
    told,
    headline: headline(story, told),
    sky: row(facts.files, files),
    ...story
  };
}
async function sofar({ root, words = "" }) {
  let id = idOf(root), at = await list(id, root), open = newestOpen(id);
  if (open && open.tree !== at.tree) {
    let had = turn(id, 0);
    if (!words && had?.kind === "now" && had.a === open.tree && had.b === at.tree)
      return { project: project(id), turn: had, same: !0 };
    let t2 = await compare({
      id,
      root,
      a: open.tree,
      at,
      words,
      prompt: open.prompt,
      n: 0,
      started: open.at,
      kind: "now"
    });
    if (t2)
      return saveTurn(id, t2), await keep(id, "a0", t2.a), await keep(id, "b0", t2.b), { project: touch(root), turn: t2 };
  }
  let last = turnIds(id).filter((n) => n > 0).reverse().map((n) => turn(id, n)).find((t2) => t2 && t2.kind !== "branch");
  if (last?.b !== at.tree) return null;
  if (!words) return { project: touch(root), turn: last };
  let t = await compare({
    id,
    root,
    a: last.a,
    at,
    words,
    prompt: last.prompt,
    n: last.n,
    kind: last.kind
  });
  return t && saveTurn(id, { ...t, at: last.at, took: last.took }), t && { project: touch(root), turn: t };
}
var gitIn = (root) => (args) => new Promise(
  (r) => execFile2(
    "git",
    ["-C", root, "-c", "core.fsmonitor=false", "-c", "core.hooksPath=/dev/null", ...args],
    { maxBuffer: 256 << 20, timeout: 3e4, encoding: "utf8", windowsHide: !0 },
    (e, o) => r(e ? null : o)
  )
);
async function branch({ cwd, base: base2 = "", words = "", pr = null }) {
  let root = rootOf(cwd);
  if (!root) return null;
  let g = gitIn(root), head = (await g(["rev-parse", "HEAD"]))?.trim();
  if (!head) return null;
  let name = (await g(["rev-parse", "--abbrev-ref", "HEAD"]))?.trim() || "HEAD", trunk = (await g(["symbolic-ref", "--short", "refs/remotes/origin/HEAD"]))?.trim(), want = String(base2 || "").replace(/^refs\/heads\//, ""), tries = (/^[\w][\w./@-]*$/.test(want) ? [`origin/${want}`, `upstream/${want}`, want] : [trunk, "origin/main", "origin/master", "main", "master"]).filter((x) => x && x !== name), from = "", to = "";
  for (let t2 of tries)
    if (from = (await g(["merge-base", `${t2}^{commit}`, "HEAD"]))?.trim() || "", to = t2.replace(/^(origin|upstream)\//, ""), from) break;
  if (!from || from === head) return null;
  let p = touch(root), at = await list(p.id, root), [a, b] = [await importTree(p.id, root, from), await importTree(p.id, root, head)];
  if (!a || !b) return null;
  let log = (await g(["log", "--format=%B%x00", `${from}..${head}`]) || "").split("\0").map((s) => s.trim()).filter(Boolean), old = turnIds(p.id).filter((n2) => n2 > 0).map((n2) => turn(p.id, n2)).find((t2) => t2?.kind === "branch" && t2.branch === name), n = old?.n || nextTurn(p.id), about2 = String(words || "").trim() || (old?.told === "branch" ? old.words : ""), t = await compare({
    id: p.id,
    root,
    a,
    at,
    b,
    words: about2 || log.join(`

`),
    n,
    kind: "branch",
    told: about2 ? "branch" : "commits"
  });
  return t ? (Object.assign(t, {
    branch: name,
    base: to,
    sha: head.slice(0, 8),
    commits: log.length,
    pr: pr || (old?.pr ?? null),
    subject: (pr?.title || old?.pr?.title || (log.length === 1 ? log[0].split(`
`)[0] : name)).slice(0, 200)
  }), saveTurn(p.id, t), await keep(p.id, `a${n}`, a), await keep(p.id, `b${n}`, b), { project: touch(root, { turns: Math.max(p.turns || 0, n) }), turn: t }) : null;
}
async function sinceCommit({ cwd, words = "" }) {
  let root = rootOf(cwd);
  if (!root) return null;
  let g = gitIn(root), p = touch(root), head = (await g(["rev-parse", "HEAD"]))?.trim();
  if (!head) return null;
  let at = await list(p.id, root), a = await importTree(p.id, root, "HEAD"), subject = "", t = a && await compare({ id: p.id, root, a, at, words, n: 0, kind: "edits" });
  return t || (a = await importTree(p.id, root, "HEAD^"), subject = (await g(["log", "-1", "--format=%B"]) || "").trim(), t = a && await compare({
    id: p.id,
    root,
    a,
    at,
    words: words || subject,
    prompt: "",
    n: 0,
    kind: "commit"
  }), t && (t.subject = subject.split(`
`)[0].slice(0, 200))), t ? (t.sha = head.slice(0, 8), saveTurn(p.id, t), await keep(p.id, "a0", t.a), await keep(p.id, "b0", t.b), { project: p, turn: t }) : null;
}
async function importTree(id, root, rev) {
  let ls = await gitIn(root)(["ls-tree", "-r", "-z", rev]);
  if (ls == null) return null;
  let rows = ls.split("\0").map((s) => /^(\d+) (\w+) (\w+)\t([\s\S]+)$/.exec(s)).filter((m) => m && m[2] === "blob");
  if (process.platform === "win32") for (let m of rows) m[1] === "120000" && (m[1] = "100644");
  let dir = path3.join(folderOf(id), "git"), index = path3.join(
    folderOf(id),
    `import-${process.pid}-${rev.replace(/\W/g, "").slice(0, 12)}`
  ), run2 = (args, input, env2 = {}) => new Promise((resolve, reject) => {
    let c = execFile2(
      "git",
      args,
      {
        cwd: dir,
        env: {
          PATH: process.env.PATH,
          HOME: process.env.HOME,
          LC_ALL: "C",
          GIT_CONFIG_NOSYSTEM: "1",
          GIT_CONFIG_GLOBAL: NUL,
          ...env2
        },
        maxBuffer: 536870912,
        timeout: 6e4,
        encoding: "buffer"
      },
      (e, o) => e ? reject(Object.assign(e, { out: o })) : resolve(o)
    );
    c.stdin.on("error", () => {
    }), c.stdin.end(input || "");
  }), own2 = (args, input) => run2([`--git-dir=${dir}`, ...args], input, { GIT_INDEX_FILE: index });
  try {
    let out = new Set(
      (await own2(
        [`--work-tree=${root}`, "check-ignore", "--no-index", "-z", "--stdin"],
        rows.map((m) => `${m[4]}\0`).join("")
      ).catch((e) => e.out || Buffer.alloc(0))).toString("utf8").split("\0").filter(Boolean)
    ), ok = rows.filter((m) => !out.has(m[4]));
    if (!ok.length) return null;
    let pack = await run2(
      ["-C", root, "-c", "core.hooksPath=/dev/null", "pack-objects", "--stdout", "-q"],
      [...new Set(ok.map((m) => m[3]))].join(`
`) + `
`
    );
    return await run2([`--git-dir=${dir}`, "index-pack", "--stdin"], pack), await own2(["read-tree", "--empty"]), await own2(
      ["update-index", "-z", "--index-info"],
      ok.map((m) => `${m[1]} ${m[3]}	${m[4]}\0`).join("")
    ), (await own2(["write-tree"])).toString().trim();
  } catch {
    return null;
  } finally {
    fs3.rmSync(index, { force: !0 });
  }
}
var skyline = (files) => files.filter((f) => f.lang && f.layer !== "support" && !f.vendored).sort((a, b) => b.lines - a.lines).slice(0, 14).map((f) => [f.layer, f.lines]);
function row(files, changed) {
  let lit2 = new Set(changed.map((f) => f.p)), real = files.filter((f) => f.lang && f.layer !== "support" && !f.vendored), mine = real.filter((f) => lit2.has(f.p)).sort((a, b) => b.lines - a.lines).slice(0, 6), pick = new Set(mine);
  for (let f of real.sort((a, b) => b.lines - a.lines)) pick.size < 18 && pick.add(f);
  return [...pick].sort((a, b) => a.p < b.p ? -1 : 1).map((f) => [f.layer, f.lines, lit2.has(f.p) ? 1 : 0]);
}
var PLAIN = {
  door: ["The front door", "Everything starts here."],
  hub: ["The meeting point", "Lots of other files come here for help."],
  core: ["The engine room", "The biggest piece of the work happens here."],
  end: ["The storeroom", "What it keeps is read and written here."],
  caller: ["A real customer", "Somebody\u2019s code using it, so you can see what it\u2019s for."]
};
async function view(id) {
  let p = project(id);
  if (!p) throw new Error("No such project.");
  let { facts, tree } = await read(id, p.root);
  setDupes(facts.files);
  let get = readAt(p.root), files = facts.files.map((f, i) => ({
    i,
    p: f.p,
    lines: f.lines || 0,
    layer: f.layer,
    sub: f.sub,
    lang: f.lang,
    used: f.used || 0,
    imp: f.imp || [],
    entry: !!f.entry,
    vendored: !!f.vendored,
    name: displayName(f.p),
    role: guessRole(f) || ""
  })), entries = facts.entries || [], tour = guidedTour({ ...facts, entries }).map((s) => {
    let line = s.line || defLine(get(s.p) || "", s.p, s.find || "main") || 1;
    return {
      p: s.p,
      line,
      kind: s.kind,
      name: PLAIN[s.kind]?.[0] || displayName(s.p),
      say: PLAIN[s.kind]?.[1] || "",
      why: s.why.replace(/^Start here: (.)/, (_, x) => x.toUpperCase())
    };
  }), stack = detectStack(facts).filter((x) => !x.workshop).slice(0, 10).map((x) => ({ id: x.id, name: x.name, what: x.what, slug: x.slug }));
  return {
    project: { id, name: p.name, copy: p.copy, root: p.root, at: p.at },
    now: working(id),
    tree,
    kind: facts.kind,
    language: mainLanguage(facts) || "",
    totals: facts.totals,
    about: about(facts),
    files,
    tour,
    stack,
    turns: turnsOf(id)
  };
}
function about(facts) {
  let d = facts.sig?.pkgDesc;
  if (d && d.length > 8) return d.slice(0, 180);
  for (let line of String(facts.readme || "").split(`
`)) {
    let s = line.replace(/<[^>]*>/g, "").replace(/!\[[^\]]*\]\([^)]*\)/g, "").replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/[*_`]/g, "").trim();
    if (s.length > 30 && !/^[#>|\-=\d[]/.test(s) && /\s/.test(s))
      return /^(.{20,170}?[.!?])(\s|$)/.exec(s)?.[1] || s.slice(0, 170);
  }
  return "";
}
var working = (id) => {
  let o = newestOpen(id);
  return o && Date.now() - (o.seen || o.at) < 45 * 6e4 ? { prompt: o.prompt || "", at: o.at, agent: o.agent || "claude" } : null;
}, turnsOf = (id) => turnIds(id).map((n) => turn(id, n)).filter(Boolean).map((t) => ({
  n: t.n,
  kind: t.kind,
  at: t.at,
  prompt: t.prompt,
  subject: t.subject,
  told: t.told,
  agent: t.agent,
  shared: t.shared,
  headline: t.headline,
  look: t.look,
  unsaid: t.unsaid?.length || 0,
  heard: t.heard,
  files: t.totals.files,
  lines: t.totals.lines,
  touched: t.touched.slice(0, 60).map((x) => x.p)
})).sort((a, b) => a.at - b.at);
async function patch(id, n, p) {
  let t = turn(id, n);
  if (!t) return null;
  let f = (await diff(id, t.a, t.b)).find((x) => x.p === p);
  if (!f) return null;
  let left = 1500;
  f.hunks = f.hunks.filter((h) => (left -= h.rows.length) > 0);
  for (let h of f.hunks) for (let r of h.rows) holdsSecret(r.s) && (r.s = hide(r.s));
  return f;
}
var fileNow = async (id, p) => {
  let root = project(id)?.root;
  if (!root || !(await read(id, root)).all.includes(p)) return null;
  let t = root && readAt(root)(p);
  return t == null ? null : t.split(`
`).map((s) => holdsSecret(s) ? hide(s) : s).join(`
`);
};

// plugin/src/main.mjs
import { spawn as spawn2 } from "node:child_process";

// plugin/src/server.mjs
import crypto2 from "node:crypto";
import fs4 from "node:fs";
import http from "node:http";
import path4 from "node:path";
import { spawn } from "node:child_process";
var VERSION = "0.1.1", INFO = path4.join(HOME, "server.json"), PORT = Number(process.env.BENTO_PORT) || 4747, TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
  ".json": "application/json",
  ".png": "image/png"
}, CSP = "default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'", same2 = (a, b) => {
  let [x, y] = [Buffer.from(String(a || "")), Buffer.from(String(b || ""))];
  return x.length === y.length && crypto2.timingSafeEqual(x, y);
}, cookieOf = (req) => /(?:^|;\s*)bento=([\w-]+)/.exec(req.headers.cookie || "")?.[1], OLD = '<!doctype html><meta charset="utf-8"><title>Bento</title><body style="font:18px/1.5 system-ui;display:grid;place-items:center;height:90vh;background:#fbf8f3;color:#1f1b16"><p style="max-width:26em;text-align:center">Open Bento from your agent, so it knows it\u2019s you.<br>In Claude Code: <b>/bento:open</b></p>', pass = (key, at = Date.now()) => {
  let t = Math.floor(at / 1e3).toString(36);
  return `${t}-${crypto2.createHmac("sha256", key).update(t).digest("base64url").slice(0, 22)}`;
}, passes = (key, k) => {
  let t = String(k).split("-")[0], at = parseInt(t, 36) * 1e3;
  return same2(k, pass(key, at)) && Date.now() - at < 26 * 36e5 && at < Date.now() + 6e4;
};
function serve({ ui: ui2, port = PORT, idle = 6 * 36e5, own: own2 = !1 }) {
  settle();
  let keyFile = path4.join(HOME, "key"), key = "";
  try {
    key = fs4.readFileSync(keyFile, "utf8").trim();
  } catch {
  }
  own2 ? key = crypto2.randomBytes(24).toString("base64url") : /^[\w-]{30,}$/.test(key) || (key = crypto2.randomBytes(24).toString("base64url"), fs4.mkdirSync(HOME, { recursive: !0, mode: 448 }), fs4.writeFileSync(keyFile, key, { mode: 384 }));
  let last = Date.now(), live = /* @__PURE__ */ new Set(), server = http.createServer(async (req, res) => {
    last = Date.now();
    let send = (status, body, type = "application/json", more = {}) => {
      res.writeHead(status, {
        "content-type": type,
        "cache-control": "no-store",
        "x-content-type-options": "nosniff",
        "referrer-policy": "no-referrer",
        "content-security-policy": CSP,
        ...more
      }), res.end(typeof body == "string" || Buffer.isBuffer(body) ? body : JSON.stringify(body));
    };
    try {
      if (!/^(127\.0\.0\.1|localhost)(:\d+)?$/.test(req.headers.host || ""))
        return send(403, "No.", "text/plain");
      let url = new URL(req.url, `http://${req.headers.host}`);
      if (url.pathname === "/health") return send(200, { bento: VERSION });
      let trusted = own2 && same2(req.headers["x-bento-key"], key);
      if (own2 && !trusted) return send(403, "No.", "text/plain");
      let k = own2 ? null : url.searchParams.get("k");
      if (k != null)
        return !passes(key, k) && !same2(cookieOf(req), key) ? send(403, OLD, "text/html; charset=utf-8") : (url.searchParams.delete("k"), send(302, "", "text/plain", {
          location: url.pathname + url.search,
          "set-cookie": `bento=${key}; HttpOnly; SameSite=Strict; Path=/; Max-Age=31536000`
        }));
      if (!trusted && !same2(cookieOf(req), key)) return send(403, OLD, "text/html; charset=utf-8");
      let from = req.headers["sec-fetch-site"];
      if (!trusted && from && !["same-origin", "none"].includes(from) && url.pathname.startsWith("/api/"))
        return send(403, { error: "No." });
      if (!url.pathname.startsWith("/api/")) {
        let p = path4.normalize(url.pathname), file = /\.[a-z0-9]+$/.test(p) ? path4.join(ui2, p) : path4.join(ui2, "index.html");
        return !file.startsWith(ui2) || !fs4.existsSync(file) ? send(404, "Not here.", "text/plain") : send(
          200,
          fs4.readFileSync(file),
          TYPES[path4.extname(file)] || "application/octet-stream"
        );
      }
      let parts = url.pathname.slice(5).split("/").map(decodeURIComponent);
      if (req.method !== "GET" && req.method !== "HEAD") {
        if (req.headers["x-bento"] !== "1") return send(403, { error: "No." });
        let pic = parts[0] === "p" && parts[2] === "picture", bits = [], size = 0;
        for await (let c of req) {
          if ((size += c.length) > (pic ? 6e5 : 2e4))
            return send(413, { error: "Too long." });
          bits.push(c);
        }
        let body = Buffer.concat(bits);
        if (pic)
          return !project(parts[1]) || body.toString("latin1", 0, 4) !== "RIFF" || !/^(day|night)$/.test(parts[3]) ? send(400, { error: "No." }) : (fs4.writeFileSync(path4.join(folderOf(parts[1]), `${parts[3]}.webp`), body, {
            mode: 384
          }), send(200, { ok: !0 }));
        let data = body.length ? JSON.parse(body.toString("utf8")) : {};
        if (parts[0] === "p" && parts[2] === "forget")
          return forget(parts[1]), send(200, { ok: !0 });
        if (parts[0] === "p" && parts[2] === "tell") {
          let p = project(parts[1]);
          return p ? (writeJson(path4.join(folderOf(p.id), "note.json"), {
            at: Date.now(),
            text: String(data.text || "").slice(0, 3e3)
          }), send(200, {
            ok: !0,
            carried: Date.now() - (readJson(path4.join(HOME, "plugin.json"))?.at || 0) < 3 * 864e5
          })) : send(404, { error: "No such project." });
        }
        return send(404, { error: "Not here." });
      }
      if (parts[0] === "live") {
        res.writeHead(200, {
          "content-type": "text/event-stream",
          "cache-control": "no-store",
          connection: "keep-alive"
        }), res.write(`: hi

`), seen ??= stateOf(projects()), live.add(res), req.on("close", () => live.delete(res));
        return;
      }
      if (parts[0] === "projects")
        return send(
          200,
          projects().map((p) => ({
            id: p.id,
            name: p.name,
            copy: p.copy,
            now: working(p.id),
            root: p.root,
            at: p.at,
            turns: p.turns || 0,
            last: turnsOf(p.id).at(-1) || null,
            mark: readJson(path4.join(folderOf(p.id), "mark.json")),
            day: drawn(p.id, "day"),
            night: drawn(p.id, "night")
          }))
        );
      if (parts[0] === "p") {
        let id = parts[1];
        if (!project(id)) return send(404, { error: "No such project." });
        if (!parts[2]) {
          let v = await view(id);
          return writeJson(path4.join(folderOf(id), "mark.json"), skyline(v.files)), send(200, v);
        }
        if (parts[2] === "t") {
          let n = Number(parts[3]);
          if (parts[4] === "patch")
            return send(200, await patch(id, n, url.searchParams.get("p") || "") || {});
          let t = turn(id, n);
          return t ? send(200, t) : send(404, { error: "That one isn\u2019t kept any more." });
        }
        if (parts[2] === "picture" && /^(day|night)$/.test(parts[3])) {
          let f = path4.join(folderOf(id), `${parts[3]}.webp`);
          return fs4.existsSync(f) ? send(200, fs4.readFileSync(f), "image/webp") : send(404, "None yet.", "text/plain");
        }
        if (parts[2] === "file")
          return send(200, { text: await fileNow(id, url.searchParams.get("p") || "") });
      }
      return send(404, { error: "Not here." });
    } catch (e) {
      send(500, { error: String(e?.message || e).slice(0, 300) });
    }
  });
  server.keepAliveTimeout = 5e3;
  let stateOf = (list2) => list2.map(
    (p) => `${p.id}:${turnIds(p.id).at(-1) ?? ""}:${mtime(p.id)}:${mtime(p.id, 0)}:${working(p.id)?.at || ""}`
  ).join("|"), seen = null, beats = 0, tick = setInterval(() => {
    if (live.size) {
      last = Date.now();
      let list2 = projects(), now = stateOf(list2);
      if (seen != null && now !== seen)
        for (let r of live) r.write(`data: ${JSON.stringify({ at: Date.now() })}

`);
      seen = now, build(list2);
    } else seen = null;
    if (!own2 && ++beats % 12 === 0 && !live.size) {
      let now = readJson(INFO);
      if (now?.pid && now.pid !== process.pid) return stop();
    }
    !own2 && Date.now() - last > idle && stop();
  }, 700), rest = 0, building = !1, build = async (list2) => {
    if (building || Date.now() < rest) return;
    let p = list2.find((x) => working(x.id));
    if (!p) return;
    building = !0;
    let t0 = Date.now();
    await sofar({ root: p.root }).catch(() => {
    }), rest = Date.now() + Math.max(2500, (Date.now() - t0) * 12), building = !1;
  }, stop = () => {
    clearInterval(tick), !own2 && readJson(INFO)?.pid === process.pid && fs4.rmSync(INFO, { force: !0 }), server.close();
    for (let r of live) r.end();
    setTimeout(() => process.exit(0), 200).unref();
  };
  return new Promise((resolve, reject) => {
    let p = port;
    server.on("error", (e) => {
      /** @type {any} */
      e.code === "EADDRINUSE" && p < port + 20 ? server.listen(++p, "127.0.0.1") : reject(e);
    }), server.on("listening", () => {
      own2 || writeJson(INFO, { port: p, pid: process.pid, v: VERSION, at: Date.now() }), resolve({ port: (
        /** @type {any} */
        server.address().port
      ), key, stop, server });
    }), server.listen(p, "127.0.0.1");
  });
}
var drawn = (id, k) => {
  try {
    return Math.round(fs4.statSync(path4.join(folderOf(id), `${k}.webp`)).mtimeMs);
  } catch {
    return 0;
  }
}, mtime = (id, n = turnIds(id).at(-1)) => {
  try {
    return fs4.statSync(path4.join(folderOf(id), "turns", `${n}.json`)).mtimeMs;
  } catch {
    return 0;
  }
};
async function up() {
  let i = readJson(INFO);
  if (!i?.port) return null;
  try {
    if ((await (await fetch(`http://127.0.0.1:${i.port}/health`, {
      signal: AbortSignal.timeout(500)
    })).json()).bento === VERSION) return i;
    try {
      process.kill(i.pid);
    } catch {
    }
  } catch {
  }
  return null;
}
async function link(where = "/", self2) {
  let i = await up();
  if (!i) {
    spawn(process.execPath, [self2, "serve"], {
      cwd: HOME,
      detached: !0,
      stdio: "ignore",
      env: process.env,
      windowsHide: !0
    }).unref();
    for (let n = 0; n < 60 && !i; n++)
      await new Promise((r) => setTimeout(r, 60)), i = await up();
  }
  if (!i) throw new Error("Bento couldn\u2019t open its page.");
  let key = fs4.readFileSync(path4.join(HOME, "key"), "utf8").trim();
  return `http://127.0.0.1:${i.port}${where}?k=${pass(key)}`;
}
async function show(where, self2) {
  if (process.env.BENTO_NO_OPEN) return void await link(where, self2);
  let inApp = readJson(path4.join(HOME, "app.json")), at = /^\/p\/([a-z0-9-]+)(?:\/(\d+))?$/.exec(where);
  if (inApp?.on && process.platform !== "linux") {
    let url = `bento://project/${at ? `${at[1]}${at[2] ? `/${at[2]}` : ""}` : ""}`, [cmd2, args] = process.platform === "darwin" ? ["open", [url]] : ["rundll32", ["url.dll,FileProtocolHandler", url]];
    if (await new Promise((r) => {
      let c = spawn(cmd2, args, { stdio: "ignore", cwd: HOME });
      c.on("error", () => r(!1)), c.on("exit", (code2) => r(code2 === 0));
    })) return;
  }
  openBrowser(await link(where, self2));
}
function openBrowser(url) {
  let [cmd2, args] = process.platform === "darwin" ? ["open", [url]] : process.platform === "win32" ? ["rundll32", ["url.dll,FileProtocolHandler", url]] : ["xdg-open", [url]], c = spawn(cmd2, args, { detached: !0, stdio: "ignore", cwd: HOME });
  c.on("error", () => {
  }), c.unref();
}

// plugin/src/mcp.mjs
import readline from "node:readline";
var TOOLS = [
  {
    name: "open_project",
    title: "Show this project in Bento",
    description: "Opens the project in Bento on the user\u2019s computer: a 3D city of its files, a short walk through how it works, and every change so far. Returns what kind of project it is and where to start reading, with file and line.",
    inputSchema: {
      type: "object",
      properties: {
        folder: {
          type: "string",
          description: "Absolute path of the project. The current folder if left out."
        },
        show: { type: "boolean", description: "Open it in the browser (default true)." }
      }
    },
    annotations: {
      readOnlyHint: !0,
      destructiveHint: !1,
      openWorldHint: !1,
      title: "Show this project in Bento"
    }
  },
  {
    name: "what_changed",
    title: "What changed, and what mattered",
    description: 'Reads the real difference in the code and returns what changed, the parts that matter first: values that moved, checks that were removed, callers left behind, tests switched off, new addresses, settings and packages, each with file and line. Pass `summary` (what you told the user you did, or the pull request\u2019s description) to see which of these it leaves out. For a whole branch or a pull request, pass `since: "branch"`. Reads only; no AI.',
    inputSchema: {
      type: "object",
      properties: {
        folder: {
          type: "string",
          description: "Absolute path of the project. The current folder if left out."
        },
        since: {
          type: "string",
          enum: ["last", "branch"],
          description: "last: since the last request (default). branch: everything on this branch, as a pull request would show it."
        },
        base: {
          type: "string",
          description: "With branch: the branch it goes back to. Found by itself if left out."
        },
        summary: {
          type: "string",
          description: "What the user was told about this work, to compare with the code."
        },
        show: { type: "boolean", description: "Open it in the browser (default false)." }
      }
    },
    annotations: {
      readOnlyHint: !0,
      destructiveHint: !1,
      openWorldHint: !1,
      title: "What changed, and what mattered"
    }
  },
  {
    name: "explain_changes",
    title: "Put a change in plain words",
    description: "Adds one plain sentence to changes from what_changed, shown beside the code in Bento and marked as yours. For someone who may never have coded: what it means for the people using the app, not how the code does it.",
    inputSchema: {
      type: "object",
      properties: {
        folder: { type: "string" },
        turn: { type: "integer", description: "The number what_changed gave." },
        notes: {
          type: "array",
          maxItems: 20,
          items: {
            type: "object",
            properties: {
              id: { type: "string", description: "The change, like c1." },
              plain: { type: "string", description: "One sentence, under 30 words." }
            },
            required: ["id", "plain"]
          }
        }
      },
      required: ["turn", "notes"]
    },
    annotations: {
      readOnlyHint: !1,
      destructiveHint: !1,
      idempotentHint: !0,
      openWorldHint: !1,
      title: "Put a change in plain words"
    }
  },
  {
    name: "who_uses",
    title: "Who relies on this file",
    description: "Which files import a file, directly and one step further: what a change to it could reach.",
    inputSchema: {
      type: "object",
      properties: {
        folder: { type: "string" },
        path: { type: "string", description: "The file, from the project\u2019s top folder." }
      },
      required: ["path"]
    },
    annotations: {
      readOnlyHint: !0,
      destructiveHint: !1,
      openWorldHint: !1,
      title: "Who relies on this file"
    }
  }
], plain = (s) => String(s || "").replace(/`/g, "");
function digest(t, url) {
  let out = [
    `${t.kind === "commit" ? `Last commit (${t.sha}${t.subject ? `: ${t.subject}` : ""})` : t.kind === "edits" ? "Edits since the last commit" : t.kind === "branch" ? `The whole branch ${t.branch}, against ${t.base} (${t.commits} commit${t.commits === 1 ? "" : "s"})` : "Since the last request"}: ${t.totals.files} files, +${t.totals.plus} \u2212${t.totals.minus}. Turn ${t.n}.`
  ], show2 = t.cards.filter((c) => c.level !== "small").slice(0, 14);
  for (let c of show2)
    out.push(
      `${c.id}. ${c.level === "look" ? "WORTH A LOOK: " : ""}${plain(c.title)}${c.more ? ` \u2014 ${plain(c.more)}` : ""} (${c.p}:${c.line}${c.users?.length ? `; used by ${c.users.length} files` : ""})${c.said === !1 && t.unsaid.includes(c.id) ? ` [not in ${t.kind === "branch" ? t.told === "commits" ? "the commit messages" : "the description" : "the summary"}]` : ""}`
    );
  let rest = t.cards.length - show2.length;
  return rest > 0 && out.push(`And ${rest} smaller.`), show2.length || out.push("Nothing that changes how it works."), url && out.push(`See it: ${url}`), out.join(`
`);
}
async function look({ cwd, summary: summary2 = "", session = "mcp" }) {
  let root = rootOf(cwd);
  if (!root) throw new Error("That isn\u2019t a project folder.");
  let id = idOf(root), open = peekOpen(id, session), r = null;
  return open?.tree && (r = await finish({ cwd: root, session, words: summary2 })), r || (r = await sofar({ root, words: summary2 })), r || (r = await sinceCommit({ cwd: root, words: summary2 })), await begin({ cwd: root, session, prompt: "" }), { root, id, ...r };
}
function mcp(self2) {
  let out = (m) => process.stdout.write(`${JSON.stringify({ jsonrpc: "2.0", ...m })}
`), here = process.env.CLAUDE_PROJECT_DIR || process.cwd();
  settle();
  let call = async (name, a) => {
    let cwd = typeof a.folder == "string" && a.folder ? a.folder : here;
    if (name === "open_project") {
      let root = rootOf(cwd);
      if (!root)
        throw new Error(`${cwd} isn\u2019t a project folder. Pass its absolute path as folder.`);
      let p = touch(root), v = await view(p.id), url = await link(`/p/${p.id}`, self2);
      return a.show !== !1 && await show(`/p/${p.id}`, self2), [
        `${v.project.name}: ${v.kind === "cli" ? "a command-line tool" : v.kind === "lib" ? "a library" : v.kind === "monorepo" ? "several projects in one" : "an app"}, mostly ${v.language}. ${v.totals.code} code files, ${v.totals.lines} lines.${v.about ? ` ${v.about}` : ""}`,
        v.stack.length ? `Built with ${v.stack.map((x) => x.name).join(", ")}.` : "",
        v.tour.length ? `A walk through it:
${v.tour.map((s, i) => `${i + 1}. ${s.p}:${s.line} \u2014 ${s.why}`).join(`
`)}` : "",
        `${a.show === !1 ? "See it" : "Open in their browser"}: ${url}`
      ].filter(Boolean).join(`
`);
    }
    if (name === "what_changed") {
      let whole = a.since === "branch", r = whole ? await branch({ cwd, base: a.base, words: String(a.summary || "") }) : await look({ cwd, summary: String(a.summary || "") });
      if (whole && !r) return "This branch has nothing yet that the one it came from doesn\u2019t.";
      let id = r.id || r.project.id, url = await link(`/p/${id}${r.turn ? `/${r.turn.n}` : ""}`, self2);
      return a.show && await show(`/p/${id}${r.turn ? `/${r.turn.n}` : ""}`, self2), r.turn ? digest(r.turn, url) : `Nothing has changed.
${url}`;
    }
    if (name === "explain_changes") {
      let id = idOf(rootOf(cwd) || cwd), t = turn(id, a.turn);
      if (!t) throw new Error("No such turn. Call what_changed first.");
      let n = 0;
      for (let x of a.notes || []) {
        let c = t.cards.find((y) => y.id === x.id);
        c && x.plain && (c.plain = String(x.plain).slice(0, 260), n++);
      }
      return saveTurn(id, t), `${n} in plain words, beside the code: ${await link(`/p/${id}/${t.n}`, self2)}`;
    }
    if (name === "who_uses") {
      let root = rootOf(cwd);
      if (!root) throw new Error("That isn\u2019t a project folder.");
      let p = touch(root), { facts } = await read(p.id, root), i = facts.files.findIndex((f) => f.p === String(a.path).replace(/^\.?\//, ""));
      if (i < 0) throw new Error(`${a.path} isn\u2019t a file Bento read here.`);
      let one = facts.files.filter((f) => f.imp?.includes(i)).map((f) => f.p), set = new Set(one), two = facts.files.filter(
        (f) => !set.has(f.p) && f.p !== a.path && f.imp?.some((j) => set.has(facts.files[j].p))
      ).map((f) => f.p);
      return one.length ? `${one.length} import it: ${one.slice(0, 40).join(", ")}${one.length > 40 ? "\u2026" : ""}
${two.length} more, one step further${two.length ? `: ${two.slice(0, 20).join(", ")}${two.length > 20 ? "\u2026" : ""}` : ""}` : "No file imports it, as far as Bento can follow (it follows imports in JavaScript, TypeScript, Python and Go).";
    }
    throw Object.assign(new Error(`No tool called ${name}.`), { code: -32602 });
  }, rl = readline.createInterface({ input: process.stdin });
  rl.on("line", async (s) => {
    let m;
    try {
      m = JSON.parse(s);
    } catch {
      return;
    }
    if (m.id === void 0) return;
    let reply = (result) => out({ id: m.id, result });
    try {
      if (m.method === "initialize")
        reply({
          protocolVersion: m.params?.protocolVersion || "2025-06-18",
          capabilities: { tools: {} },
          serverInfo: { name: "bento", title: "Bento", version: VERSION },
          instructions: 'Bento shows people their own project and what changed in it. Use open_project for "show me this project" or "how does this work". Use what_changed for "what did you change", "review this", or before a commit; with since "branch" for a pull request; quote its file and line, and say plainly anything it marks as not in the summary. It reads code on this computer and sends nothing anywhere.'
        });
      else if (m.method === "ping") reply({});
      else if (m.method === "tools/list") reply({ tools: TOOLS });
      else if (m.method === "tools/call")
        try {
          reply({
            content: [
              { type: "text", text: await call(m.params?.name, m.params?.arguments || {}) }
            ]
          });
        } catch (e) {
          reply({ content: [{ type: "text", text: String(e.message || e) }], isError: !0 });
        }
      else out({ id: m.id, error: { code: -32601, message: "Not something Bento does." } });
    } catch (e) {
      out({ id: m.id, error: { code: -32603, message: String(e?.message || e) } });
    }
  }), rl.on("close", () => process.exit(0));
}

// plugin/src/pr.mjs
import { execFile as execFile3 } from "node:child_process";
var TOOL = /create_pull_request|pull_request_create|create_merge_request/, COMMAND = /(?:^|[\s;&|(])(?:gh\s+pr\s+create|glab\s+mr\s+create)\b/, opensPr = (tool, input) => TOOL.test(String(tool)) || COMMAND.test(typeof input == "string" ? input : String(input?.command || input?.cmd || ""));
async function pullRequest({ tool_input: input = {}, tool_response = "", cwd }) {
  let said2 = typeof tool_response == "string" ? tool_response : JSON.stringify(tool_response), m = /https:\/\/[^\s"'\\<>]+\/(?:pull|pulls|merge_requests)\/(\d+)/.exec(said2);
  if (!m) return null;
  let pr = {
    url: m[0],
    number: Number(m[1]),
    title: String(input.title || ""),
    body: String(input.body || input.description || ""),
    base: String(input.base || input.baseBranch || input.target_branch || "")
  };
  if (!COMMAND.test(typeof input == "string" ? input : String(input.command || ""))) return pr;
  let out = await new Promise(
    (r) => execFile3(
      "gh",
      ["pr", "view", pr.url, "--json", "title,body,baseRefName"],
      { cwd, timeout: 8e3, windowsHide: !0, env: { ...process.env, GH_PROMPT_DISABLED: "1" } },
      (e, o) => r(e ? "" : o)
    )
  );
  try {
    let v = JSON.parse(String(out));
    return { ...pr, title: v.title || "", body: v.body || "", base: v.baseRefName || "" };
  } catch {
    return { ...pr, title: "", body: "" };
  }
}

// plugin/src/watch.mjs
import fs5 from "node:fs";
import os2 from "node:os";
import path5 from "node:path";

// plugin/src/card.mjs
var plain2 = (s) => String(s || "").replace(/`/g, ""), things = (n) => `${n} ${n === 1 ? "thing" : "things"} changed`, CUT = 96, cut = (s) => s.length > CUT ? `${s.slice(0, CUT - 1).trimEnd()}\u2026` : s;
function card(r) {
  if (!r?.turn) return null;
  let { turn: t, project: project2 } = r, isPr = t.kind === "branch", real = t.cards.filter((c) => c.level !== "small");
  if (!real.length && !isPr) return null;
  let miss = real.filter((c) => t.unsaid.includes(c.id)), rows = [...miss, ...real.filter((c) => !miss.includes(c))].slice(0, isPr ? 5 : 3).map((c) => ({
    text: cut(plain2(c.title)),
    at: `${c.p}:${c.line}`,
    unsaid: miss.includes(c),
    look: c.level === "look"
  }));
  return {
    project: project2.name,
    id: project2.id,
    n: t.n,
    name: isPr ? t.pr?.number ? `Pull request #${t.pr.number}` : `Branch ${t.branch}` : "Bento",
    title: real.length ? things(real.length) : "Nothing that changes how it works",
    miss: miss.length ? isPr ? `${miss.length} not in ${t.told === "commits" ? "its commit messages" : "its description"}` : `${miss.length} your agent didn\u2019t mention` : "",
    // (worth saying too: somebody who reads only the description has the whole story)
    all: isPr && t.told === "branch" && t.heard && real.length && !miss.length ? "all in its description" : "",
    rows,
    rest: real.length - rows.length,
    files: t.totals.files,
    plus: t.totals.plus,
    minus: t.totals.minus,
    sky: t.sky || [],
    pr: t.pr || null,
    // (offered only for what nobody mentioned: a question about everything would be noise)
    ask: miss[0] ? `${isPr ? "The pull request" : "You"} didn\u2019t mention this: ${cut(plain2(miss[0].title))} (${miss[0].p}:${miss[0].line}). Why, and did you mean to?` : ""
  };
}
function asText(c, url) {
  let head = [
    c.name === "Bento" ? c.title : `${c.name}: ${c.title[0].toLowerCase()}${c.title.slice(1)}`,
    c.miss || c.all
  ].filter(Boolean).join(" \xB7 ");
  return [
    `\u25E7 ${c.name === "Bento" ? "Bento \xB7 " : ""}${head}`,
    ...c.rows.map(
      (r) => `  ${r.unsaid || r.look ? "\u25CF" : "\xB7"} ${r.text}  ${r.at}${r.unsaid && c.rows.some((x) => !x.unsaid) ? "  \u2190 not mentioned" : ""}`
    ),
    ...c.rest > 0 ? [`    and ${c.rest} more`] : [],
    `  See it: ${url}`
  ].join(`
`);
}
function asNote(c, t, url, drawn2) {
  let missing = c.rows.filter((r) => r.unsaid), list2 = (rows) => rows.map((r) => `- ${r.text} (${r.at})`).join(`
`), told = TOLD[t.told] || TOLD.branch, out = [
    `Bento compared this branch with ${t.base || "its base"} by reading the code: ${c.files} files, +${c.plus} \u2212${c.minus}.`
  ];
  if (missing.length && out.push(`Not in ${told}:
${list2(missing)}`), drawn2) {
    if (!missing.length) return "";
    out.push(
      "The user can see this list. In your reply, say in one plain sentence why each of these is there and whether you meant it, and offer to add it to the description. Don\u2019t change the description unless they say so."
    );
  } else {
    let others = c.rows.filter((r) => !r.unsaid);
    others.length && out.push(
      `${missing.length ? "Also changed" : "What changed"}:
${list2(others)}${c.rest > 0 ? `
- and ${c.rest} more` : ""}`
    ), out.push(
      `End your reply with a short \u201CWhat changed\u201D list for the user, in plain words, at most five lines, with the file for each.${missing.length ? " Start with what isn\u2019t in the description, say why it\u2019s there, and offer to add it. Don\u2019t change the description unless they say so." : ""} Finish with this link: ${url}`
    );
  }
  return out.join(`

`);
}

// plugin/src/watch.mjs
var HOME2 = os2.homedir(), PLACES = () => [
  {
    agent: "claude",
    dir: process.env.BENTO_CLAUDE_LOGS || path5.join(process.env.CLAUDE_CONFIG_DIR || path5.join(HOME2, ".claude"), "projects")
  },
  {
    agent: "codex",
    dir: process.env.BENTO_CODEX_LOGS || path5.join(process.env.CODEX_HOME || path5.join(HOME2, ".codex"), "sessions")
  }
], TAIL = 512 * 1024, FRESH = 36 * 36e5;
function projectAt(p) {
  let dir = p;
  for (let i = 0; i < 12 && !isDir(dir); i++) dir = path5.dirname(dir);
  let root = rootOf(dir);
  return !root || !process.env.BENTO_WATCH_ANY && [os2.tmpdir(), "/tmp", "/private/tmp", "/private/var/folders"].some(
    (t) => root === t || root.startsWith(`${t}${path5.sep}`)
  ) ? null : [
    ".git",
    "package.json",
    "pyproject.toml",
    "Cargo.toml",
    "go.mod",
    "requirements.txt",
    "index.html",
    "Gemfile",
    "composer.json",
    "pom.xml"
  ].some((f) => fs5.existsSync(path5.join(root, f))) ? root : null;
}
var isDir = (p) => {
  try {
    return fs5.statSync(p).isDirectory();
  } catch {
    return !1;
  }
};
function placesIn(input, cwd) {
  if (!input) return [];
  let out = [];
  if (typeof input == "object")
    for (let k of ["file_path", "notebook_path", "path", "workdir", "cwd"])
      typeof input[k] == "string" && out.push(input[k]);
  let text = typeof input == "string" ? input : [input.command, input.cmd].flat().filter((x) => typeof x == "string").join(" ");
  for (let m of text.slice(0, 2e4).matchAll(
    /(?:^|[\s;&|("'`])(?:cd|git -C)\s+(?:"([^"]+)"|'([^']+)'|([^\s;&|)"'`]+))|\*\*\* (?:Update|Add|Delete) File: (.+)|"(?:workdir|cwd)"\s*:\s*"([^"]+)"/g
  ))
    out.push(m[1] || m[2] || m[3] || m[4] || m[5]);
  return out.map(
    (p) => p.trim().replace(/^~(?=\/|$)/, HOME2).replace(/\\ /g, " ")
  ).map((p) => path5.isAbsolute(p) ? p : cwd ? path5.resolve(cwd, p) : "").filter((p) => p && !/[$*`]/.test(p));
}
var textOf = (content) => typeof content == "string" ? content : Array.isArray(content) ? content.filter(
  (x) => x?.type === "text" || x?.type === "input_text" || x?.type === "output_text"
).map((x) => x.text).join(`
`) : "";
function reader(agent, act) {
  let s = {
    id: "",
    cwd: "",
    open: !1,
    prompt: "",
    words: "",
    msg: "",
    calls: /* @__PURE__ */ new Map(),
    skip: !1
  }, start2 = (prompt) => {
    s.open = !0, s.prompt = prompt, s.words = "", act.start(prompt);
  }, call = (id, tool, input) => {
    s.open || start2(s.prompt);
    for (let p of placesIn(input, s.cwd)) act.place(p);
    opensPr(tool, input) && s.calls.set(id, input);
  }, answer = (id, text) => {
    let input = s.calls.get(id);
    input !== void 0 && (s.calls.delete(id), act.pr({ tool_input: input, tool_response: text, cwd: s.cwd }));
  }, done = (words) => {
    s.open && (s.open = !1, act.done(words));
  }, claude = (j) => {
    if (j.isSidechain || j.type !== "user" && j.type !== "assistant") return;
    j.sessionId && (s.id = j.sessionId), j.cwd && (s.cwd = j.cwd);
    let m = j.message || {};
    if (j.type === "user") {
      let results = Array.isArray(m.content) ? m.content.filter((x) => x?.type === "tool_result") : [];
      for (let r of results) answer(r.tool_use_id, textOf(r.content));
      if (results.length || j.isMeta) return;
      let text = textOf(m.content).trim();
      if (/^\[Request interrupted/.test(text)) return done("");
      if (!text || /^<(local-command|command-name|command-message|bash-)/.test(text) || j.isCompactSummary)
        return;
      start2(j.origin?.kind && j.origin.kind !== "human" ? s.prompt : text);
    } else {
      m.id !== s.msg && (s.msg = m.id, s.words = "");
      let blocks = Array.isArray(m.content) ? m.content : [];
      s.words = [s.words, textOf(blocks)].filter(Boolean).join(`
`);
      for (let b of blocks) b?.type === "tool_use" && call(b.id, b.name, b.input);
      ["end_turn", "stop_sequence", "max_tokens", "refusal"].includes(m.stop_reason) && textOf(blocks) && done(s.words);
    }
  }, codex = (j) => {
    let p = j.payload || {};
    if (j.type === "session_meta")
      s.id = p.id || p.session_id || s.id, s.cwd = p.cwd || s.cwd, p.source && typeof p.source == "object" && "subagent" in p.source && (s.skip = !0);
    else if (j.type === "turn_context") s.cwd = p.cwd || s.cwd;
    else if (j.type === "event_msg")
      p.type === "task_started" ? start2("") : p.type === "user_message" ? ask2(p.message) : p.type === "task_complete" ? done(p.last_agent_message || "") : p.type === "turn_aborted" && done("");
    else if (j.type === "response_item")
      if (p.type === "message" && p.role === "user") ask2(textOf(p.content));
      else if (p.type === "function_call" || p.type === "custom_tool_call" || p.type === "local_shell_call") {
        let input = p.input ?? p.arguments ?? p.action ?? "";
        if (typeof input == "string" && input[0] === "{")
          try {
            input = JSON.parse(input);
          } catch {
          }
        call(p.call_id, p.name, input);
      } else (p.type === "function_call_output" || p.type === "custom_tool_call_output") && answer(p.call_id, typeof p.output == "string" ? p.output : JSON.stringify(p.output || ""));
  }, ask2 = (text) => {
    let t = String(text || "").trim();
    !t || t[0] === "<" || /^# AGENTS\.md/.test(t) || !s.open || s.prompt || (s.prompt = t, act.asked(t));
  };
  return {
    s,
    line(text) {
      let j;
      try {
        j = JSON.parse(text);
      } catch {
        return;
      }
      s.skip || (agent === "codex" ? codex : claude)(j);
    }
  };
}
function watch({ on = () => {
} } = {}) {
  let files = /* @__PURE__ */ new Map(), watchers = [], stopped = !1, quiet = (e) => process.env.BENTO_DEBUG && console.error(e);
  function follow(agent, file) {
    let f = {
      agent,
      file,
      at: 0,
      rest: "",
      roots: /* @__PURE__ */ new Map(),
      line: Promise.resolve(),
      live: !1,
      timer: null,
      reading: !1,
      again: !1,
      used: Date.now(),
      prs: [],
      told: /* @__PURE__ */ new Map()
    }, next = (fn) => f.line = f.line.then(() => stopped ? null : fn()).catch(quiet), begin2 = (root) => next(async () => {
      let p = await begin({ cwd: root, session: r.s.id, prompt: r.s.prompt, agent });
      p && on({ type: "work", project: p, agent });
    }), use = (p, tell2 = !0) => {
      let root = projectAt(p);
      if (!root) return;
      let known = f.roots.has(root);
      f.roots.delete(root), f.roots.set(root, Date.now()), f.roots.size > 6 && f.roots.delete(f.roots.keys().next().value), !known && tell2 && f.live && r.s.open && begin2(root);
    }, r = reader(agent, {
      start() {
        if (clearTimeout(f.timer), f.timer = null, r.s.cwd && use(r.s.cwd, !1), f.live) for (let root of f.roots.keys()) begin2(root);
      },
      place: (p) => use(p),
      asked(prompt) {
        f.live && next(
          () => [...f.roots.keys()].forEach((root) => ask(idOf(root), r.s.id, prompt))
        );
      },
      pr(c) {
        f.live && f.prs.push(c);
      },
      done(words) {
        f.live && (clearTimeout(f.timer), f.timer = setTimeout(() => {
          f.timer = null;
          let prs = f.prs.splice(0);
          for (let root of f.roots.keys())
            next(async () => {
              let id = idOf(root), had = f.told.get(root), t = (await finish({ cwd: root, session: r.s.id, words }))?.turn || justDone(id, r.s.id), d = t && t.at !== had ? { project: project(id), turn: t } : null;
              d && f.told.set(root, t.at), d && on({ type: "done", project: d.project, card: card(d), agent });
            });
          for (let c of prs)
            next(async () => {
              let root = projectAt(placesIn(c.tool_input, c.cwd).at(-1) || c.cwd), pr = root && await pullRequest(c), d = pr && await branch({
                cwd: root,
                base: pr.base,
                words: [pr.title, pr.body].filter(Boolean).join(`

`),
                pr: { url: pr.url, number: pr.number, title: pr.title }
              });
              d && on({ type: "pr", project: d.project, card: card(d), agent });
            });
        }, 900));
      }
    });
    return f.r = r, files.set(file, f), f;
  }
  function read2(f) {
    if (f.reading) return void (f.again = !0);
    f.reading = !0;
    try {
      let size = fs5.statSync(f.file).size;
      size < f.at && (f.at = 0);
      let fd = fs5.openSync(f.file, "r");
      try {
        let buf = Buffer.allocUnsafe(1048576);
        for (; f.at < size; ) {
          let n = fs5.readSync(fd, buf, 0, Math.min(buf.length, size - f.at), f.at);
          if (!n) break;
          f.at += n, f.rest = f.rest.length ? Buffer.concat([f.rest, buf.subarray(0, n)]) : Buffer.from(buf.subarray(0, n));
          for (let i; (i = f.rest.indexOf(10)) >= 0; f.rest = f.rest.subarray(i + 1))
            i && f.r.line(f.rest.toString("utf8", 0, i));
          f.rest.length > 64 << 20 && (f.rest = "");
        }
      } finally {
        fs5.closeSync(fd);
      }
      f.used = Date.now();
    } catch (e) {
      quiet(e);
    }
    f.reading = !1, f.again && (f.again = !1, read2(f));
  }
  function join(agent, file) {
    let f = follow(agent, file), size = 0;
    try {
      if (size = fs5.statSync(file).size, agent === "codex" && size > TAIL) {
        let fd = fs5.openSync(file, "r"), b = Buffer.alloc(TAIL), n = fs5.readSync(fd, b, 0, TAIL, 0);
        fs5.closeSync(fd);
        let i = b.subarray(0, n).indexOf(10);
        i > 0 && f.r.line(b.toString("utf8", 0, i));
      }
    } catch {
    }
    if (f.at = Math.max(0, size - TAIL), read2(f), f.live = !0, f.r.s.open)
      for (let root of f.roots.keys())
        begin({ cwd: root, session: f.r.s.id, prompt: f.r.s.prompt, agent }).then((p) => p && on({ type: "work", project: p, agent }), quiet);
    return f;
  }
  let since = Date.now();
  function changed(agent, file) {
    if (stopped || !file.endsWith(".jsonl") || /[\\/]subagents[\\/]/.test(file)) return;
    let f = files.get(file);
    if (!f) {
      let st;
      try {
        st = fs5.statSync(file);
      } catch {
        return;
      }
      if ((st.birthtimeMs || st.ctimeMs) >= since)
        f = follow(agent, file), f.live = !0;
      else return void join(agent, file);
    }
    read2(f);
  }
  function recent(dir, ms) {
    let out = [], walk = (d, deep) => {
      let list2 = [];
      try {
        list2 = fs5.readdirSync(d, { withFileTypes: !0 });
      } catch {
      }
      for (let e of list2) {
        let p = path5.join(d, e.name);
        if (e.isDirectory())
          deep < 4 && e.name !== "subagents" && walk(p, deep + 1);
        else if (e.name.endsWith(".jsonl"))
          try {
            let at = fs5.statSync(p).mtimeMs;
            Date.now() - at < ms && out.push([p, at]);
          } catch {
          }
      }
    };
    return walk(dir, 0), out.sort((a, b) => b[1] - a[1]).map((x) => x[0]);
  }
  let seen = [];
  for (let { agent, dir } of PLACES()) {
    if (!isDir(dir)) continue;
    seen.push(agent);
    for (let f of recent(dir, 2 * 36e5).slice(0, 40)) join(agent, f);
    let told = !1;
    try {
      let w = fs5.watch(
        dir,
        { recursive: !0, persistent: !0 },
        (_e, name) => name && changed(agent, path5.join(dir, String(name)))
      );
      w.on("error", quiet), watchers.push(w), told = !0;
    } catch (e) {
      quiet(e);
    }
    let t = setInterval(
      () => recent(dir, told ? 9e4 : 6e5).forEach((f) => changed(agent, f)),
      told ? 2e4 : 2500
    );
    watchers.push({ close: () => clearInterval(t) });
  }
  let tidy2 = setInterval(() => {
    for (let [k, f] of files) Date.now() - f.used > FRESH && files.delete(k);
  }, 36e5);
  return {
    /** the agents that keep logs here */
    agents: seen,
    /** the projects worked on lately, newest first: so there's something to see the first time you look */
    lately(max = 6) {
      let roots = [];
      for (let f of files.values()) for (let [root, at] of f.roots) roots.push([root, at]);
      return [...new Set(roots.sort((a, b) => b[1] - a[1]).map((x) => x[0]))].slice(0, max);
    },
    stop() {
      stopped = !0, clearInterval(tidy2);
      for (let f of files.values()) clearTimeout(f.timer);
      for (let w of watchers) w.close();
    },
    /** everything asked for so far is done (for tests) */
    settled: () => Promise.all([...files.values()].map((f) => f.line))
  };
}

// plugin/src/main.mjs
var self = fileURLToPath(import.meta.url), ui = process.env.BENTO_UI || path6.join(path6.dirname(self), "ui"), [cmd = "open", what] = process.argv.slice(2), stdin = async () => {
  let s = "";
  for await (let c of process.stdin) if ((s += c).length > 4e6) break;
  try {
    return JSON.parse(s);
  } catch {
    return {};
  }
};
async function hook() {
  let j = await stdin(), cwd = j.cwd || process.env.CLAUDE_PROJECT_DIR || process.cwd(), session = j.session_id || "x";
  if (hasGit()) {
    if (what === "prompt") {
      let root = rootOf(cwd);
      if (!root) return;
      let id = idOf(root);
      writeJson(path6.join(HOME, "plugin.json"), { at: Date.now() });
      let isNew = !project(id), p;
      if (started(id)) p = await begin({ cwd, session, prompt: j.prompt });
      else {
        if (looking(id)) return;
        {
          p = touch(root);
          let child = spawn2(process.execPath, [self, "begin"], {
            detached: !0,
            stdio: ["pipe", "ignore", "ignore"],
            env: process.env,
            windowsHide: !0
          });
          child.stdin.on("error", () => {
          }), child.stdin.end(
            JSON.stringify({ cwd, session, prompt: String(j.prompt || "").slice(0, 4e3) })
          ), child.unref();
          for (let i = 0; i < 36 && !peekOpen(id, session); i++)
            await new Promise((r) => setTimeout(r, 50));
        }
      }
      if (!p) return;
      let out = {}, file = path6.join(folderOf(id), "note.json"), note = readJson(file);
      note?.text && Date.now() - note.at < 24 * 36e5 && (out.hookSpecificOutput = {
        hookEventName: "UserPromptSubmit",
        additionalContext: `From Bento, chosen by the user on its page:
${note.text}`
      }, fs6.rmSync(file, { force: !0 })), isNew && !process.env.BENTO_DRAWS && (out.systemMessage = `\u25E7 Bento can see ${p.name} now. Your city: ${await link(`/p/${p.id}`, self)}`), Object.keys(out).length && process.stdout.write(JSON.stringify(out));
    } else if (what === "pr") {
      let pr = await pullRequest({ ...j, cwd });
      if (!pr) return;
      let r = await branch({
        cwd,
        base: pr.base,
        words: [pr.title, pr.body].filter(Boolean).join(`

`),
        pr: { url: pr.url, number: pr.number, title: pr.title }
      });
      if (!r) return;
      openTurn(r.project.id, `${session}-pr`, { n: r.turn.n, at: Date.now() });
      let c = card(r), note = asNote(c, r.turn, await link(`/p/${r.project.id}/${r.turn.n}`, self), DRAWN);
      note && process.stdout.write(
        JSON.stringify({
          hookSpecificOutput: { hookEventName: "PostToolUse", additionalContext: note }
        })
      );
    } else if (what === "stop" || what === "card") {
      let r = await finish({ cwd, session, words: j.last_assistant_message || "" }), root = rootOf(cwd);
      if (!root) return;
      let id = idOf(root), pr = takeOpen(id, `${session}-pr`), t = pr && Date.now() - pr.at < 36e5 && turn(id, pr.n);
      t && saveTurn(id, Object.assign(t, { at: Date.now() }));
      let c = card(t ? { project: project(id), turn: t } : r);
      if (!c) return;
      process.stdout.write(
        JSON.stringify(
          what === "card" ? c : { systemMessage: asText(c, await link(`/p/${id}/${c.n}`, self)) }
        )
      );
    }
  }
}
var DRAWN = !!process.env.BENTO_DRAWS || /^(cli|claude-desktop|claude-vscode)$/.test(process.env.CLAUDE_CODE_ENTRYPOINT || "cli"), run = {
  hook: () => hook().catch((e) => process.env.BENTO_DEBUG && console.error(e)).finally(() => process.exit(0)),
  begin: async () => void await begin(await stdin()),
  mcp: () => mcp(self),
  serve: () => serve({ ui }),
  // inside the Bento app: its page, and following what your agents do. It ends when the app does.
  async app() {
    let up2 = (
      /** @type {any} */
      process.parentPort
    );
    if (!up2) throw new Error("This part belongs to the Bento app.");
    try {
      os3.setPriority(5);
    } catch {
    }
    let say2 = (m) => up2.postMessage(m);
    if (!hasGit()) return say2({ type: "no-git" });
    let s = await serve({ ui, port: 0, own: !0 }), w = watch({ on: (e) => say2(e) });
    say2({ type: "ready", port: s.port, key: s.key, agents: w.agents }), up2.on("message", async ({ data }) => {
      if (data?.type === "file") {
        let f = await fileNow(String(data.id), String(data.p)).catch(() => null);
        say2({
          type: "file",
          ask: data.ask,
          file: f == null ? null : path6.join(project(data.id).root, data.p)
        });
      }
    });
    for (let root of w.lately().reverse()) {
      let id = idOf(root);
      started(id) || await meet(root).then(
        (p) => p && say2({ type: "met", project: p }),
        () => {
        }
      );
    }
  },
  async open() {
    let root = rootOf(what || process.cwd()), p = root && touch(root), where = p ? `/p/${p.id}` : "/";
    await show(where, self), console.log(
      `${p ? `${p.name} is open in Bento` : "Your projects"}:
${await link(where, self)}`
    );
  },
  // (from the card in your session: straight to that change)
  async see() {
    await show(`/p/${what}${Number(process.argv[4]) ? `/${Number(process.argv[4])}` : ""}`, self);
  },
  async changes() {
    let r = await look({ cwd: process.cwd(), session: "cli" }), url = await link(`/p/${r.id}${r.turn ? `/${r.turn.n}` : ""}`, self);
    console.log(r.turn ? digest(r.turn, url) : `Nothing has changed.
${url}`);
  },
  async pr() {
    let r = await branch({ cwd: process.cwd(), base: what });
    if (!r) return console.log("This branch has nothing the one it came from doesn\u2019t.");
    console.log(asText({ ...card(r) }, await link(`/p/${r.project.id}/${r.turn.n}`, self)));
  },
  version: () => console.log(VERSION),
  help: () => console.log(
    `bento            see this project in your browser
bento changes    what changed, and what mattered
bento pr [base]  the whole branch, against the one it goes back to
bento mcp        the tools, for your agent`
  )
}, go = run[cmd.replace(/^--?/, "")] || run.help;
Promise.resolve(go()).catch((e) => {
  console.error(e.message || e), process.exit(1);
});
