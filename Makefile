.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara1273 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara1273 demo

grafico:
	./bin/ara1273 grafico > assets/grafico.svg

serve:
	./bin/ara1273 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara1273 grafico > /tmp/ara1273-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1273-grafico-check.svg
	./bin/ara1273 demo > /dev/null
	./bin/ara1273 demo --lang pt > /dev/null
	./bin/ara1273 demo --lang es > /dev/null
	./bin/ara1273 assist exemplo/candidates.json > /dev/null

clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
