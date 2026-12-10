.PHONY: all
all: build

.PHONY: sync-wasm
sync-wasm: node_modules/
	node scripts/copy-kcl-wasm.mjs

.PHONY: serve
serve: sync-wasm
	npx esbuild --bundle src/example.ts --outdir=public --servedir=public --serve=localhost:3000

.PHONY: build
build: node_modules/
	-mkdir pkg/
	npx tsc --build
	npx esbuild --bundle --format=cjs --external:@kittycad/lib --sourcemap src/index.ts --outfile=pkg/index.js
	cp package.json pkg/
	cp README.md pkg/
	cp screenshot.png pkg/

clean:
	-rm -r pkg
	
node_modules/:
	npm install
