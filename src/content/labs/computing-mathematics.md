---
title: Computing Mathematics
slug: computing-mathematics
order: 1
status: Y2S2
type: Formula sheet
description: Y2S2 formulas for vectors, determinants, adjugates, inverses and linear systems.
topics:
  - Vectors
  - Matrices
  - Linear systems
---

## Vectors

<dl class="formulas">
  <dt>2D magnitude</dt>
  <dd><math display="block"><mrow><mo>‖</mo><mi mathvariant="bold">v</mi><mo>‖</mo></mrow><mo>=</mo><msqrt><msup><mi>x</mi><mn>2</mn></msup><mo>+</mo><msup><mi>y</mi><mn>2</mn></msup></msqrt></math></dd>
  <dt>3D magnitude</dt>
  <dd><math display="block"><mrow><mo>‖</mo><mi mathvariant="bold">v</mi><mo>‖</mo></mrow><mo>=</mo><msqrt><msup><mi>x</mi><mn>2</mn></msup><mo>+</mo><msup><mi>y</mi><mn>2</mn></msup><mo>+</mo><msup><mi>z</mi><mn>2</mn></msup></msqrt></math></dd>
  <dt>3D dot product</dt>
  <dd><math display="block"><mi mathvariant="bold">u</mi><mo>⋅</mo><mi mathvariant="bold">v</mi><mo>=</mo><msub><mi mathvariant="bold">u</mi><mn>1</mn></msub><msub><mi mathvariant="bold">v</mi><mn>1</mn></msub><mo>+</mo><msub><mi mathvariant="bold">u</mi><mn>2</mn></msub><msub><mi mathvariant="bold">v</mi><mn>2</mn></msub><mo>+</mo><msub><mi mathvariant="bold">u</mi><mn>3</mn></msub><msub><mi mathvariant="bold">v</mi><mn>3</mn></msub></math></dd>
  <dt>Angle between non-zero vectors</dt>
  <dd><math display="block"><mi>θ</mi><mo>=</mo><msup><mi>cos</mi><mrow><mo>−</mo><mn>1</mn></mrow></msup><mrow><mo>(</mo><mfrac><mrow><mi mathvariant="bold">u</mi><mo>⋅</mo><mi mathvariant="bold">v</mi></mrow><mrow><mrow><mo>‖</mo><mi mathvariant="bold">u</mi><mo>‖</mo></mrow><mrow><mo>‖</mo><mi mathvariant="bold">v</mi><mo>‖</mo></mrow></mrow></mfrac><mo>)</mo></mrow></math></dd>
</dl>

## 2 × 2 matrices

<dl class="formulas">
  <dt>Matrix</dt>
  <dd><math display="block"><mi>A</mi><mo>=</mo><mrow><mo>[</mo><mtable><mtr><mtd><mi>a</mi></mtd><mtd><mi>b</mi></mtd></mtr><mtr><mtd><mi>c</mi></mtd><mtd><mi>d</mi></mtd></mtr></mtable><mo>]</mo></mrow></math></dd>
  <dt>Determinant</dt>
  <dd><math display="block"><mi>det</mi><mrow><mo>(</mo><mi>A</mi><mo>)</mo></mrow><mo>=</mo><mi>a</mi><mi>d</mi><mo>−</mo><mi>b</mi><mi>c</mi></math></dd>
  <dt>Adjugate (classical adjoint)</dt>
  <dd><math display="block"><mi>adj</mi><mrow><mo>(</mo><mi>A</mi><mo>)</mo></mrow><mo>=</mo><mrow><mo>[</mo><mtable><mtr><mtd><mi>d</mi></mtd><mtd><mo>−</mo><mi>b</mi></mtd></mtr><mtr><mtd><mo>−</mo><mi>c</mi></mtd><mtd><mi>a</mi></mtd></mtr></mtable><mo>]</mo></mrow></math></dd>
</dl>

## 3 × 3 matrices

<dl class="formulas">
  <dt>Matrix</dt>
  <dd><math display="block"><mi>A</mi><mo>=</mo><mrow><mo>[</mo><mtable><mtr><mtd><mi>a</mi></mtd><mtd><mi>b</mi></mtd><mtd><mi>c</mi></mtd></mtr><mtr><mtd><mi>d</mi></mtd><mtd><mi>e</mi></mtd><mtd><mi>f</mi></mtd></mtr><mtr><mtd><mi>g</mi></mtd><mtd><mi>h</mi></mtd><mtd><mi>i</mi></mtd></mtr></mtable><mo>]</mo></mrow></math></dd>
  <dt>Determinant</dt>
  <dd><math display="block"><mi>det</mi><mrow><mo>(</mo><mi>A</mi><mo>)</mo></mrow><mo>=</mo><mi>a</mi><mrow><mo>(</mo><mi>e</mi><mi>i</mi><mo>−</mo><mi>f</mi><mi>h</mi><mo>)</mo></mrow><mo>−</mo><mi>b</mi><mrow><mo>(</mo><mi>d</mi><mi>i</mi><mo>−</mo><mi>f</mi><mi>g</mi><mo>)</mo></mrow><mo>+</mo><mi>c</mi><mrow><mo>(</mo><mi>d</mi><mi>h</mi><mo>−</mo><mi>e</mi><mi>g</mi><mo>)</mo></mrow></math></dd>
  <dt>Adjugate (cofactor transpose)</dt>
  <dd><math display="block"><mi>adj</mi><mrow><mo>(</mo><mi>A</mi><mo>)</mo></mrow><mo>=</mo><msup><mrow><mo>[</mo><mtable><mtr><mtd><mi>e</mi><mi>i</mi><mo>−</mo><mi>f</mi><mi>h</mi></mtd><mtd><mi>f</mi><mi>g</mi><mo>−</mo><mi>d</mi><mi>i</mi></mtd><mtd><mi>d</mi><mi>h</mi><mo>−</mo><mi>e</mi><mi>g</mi></mtd></mtr><mtr><mtd><mi>c</mi><mi>h</mi><mo>−</mo><mi>b</mi><mi>i</mi></mtd><mtd><mi>a</mi><mi>i</mi><mo>−</mo><mi>c</mi><mi>g</mi></mtd><mtd><mi>b</mi><mi>g</mi><mo>−</mo><mi>a</mi><mi>h</mi></mtd></mtr><mtr><mtd><mi>b</mi><mi>f</mi><mo>−</mo><mi>c</mi><mi>e</mi></mtd><mtd><mi>c</mi><mi>d</mi><mo>−</mo><mi>a</mi><mi>f</mi></mtd><mtd><mi>a</mi><mi>e</mi><mo>−</mo><mi>b</mi><mi>d</mi></mtd></mtr></mtable><mo>]</mo></mrow><mi>T</mi></msup></math></dd>
</dl>

## Inverses and linear systems

<dl class="formulas">
  <dt>Multiplication (in general)</dt>
  <dd><math display="block"><mi>A</mi><mi>B</mi><mo>≠</mo><mi>B</mi><mi>A</mi></math></dd>
  <dt>Inverse identity</dt>
  <dd><math display="block"><mi>A</mi><msup><mi>A</mi><mrow><mo>−</mo><mn>1</mn></mrow></msup><mo>=</mo><msup><mi>A</mi><mrow><mo>−</mo><mn>1</mn></mrow></msup><mi>A</mi><mo>=</mo><mi>I</mi></math></dd>
  <dt>Inverse, det(A) ≠ 0</dt>
  <dd><math display="block"><msup><mi>A</mi><mrow><mo>−</mo><mn>1</mn></mrow></msup><mo>=</mo><mfrac><mrow><mn>1</mn></mrow><mrow><mi>det</mi><mrow><mo>(</mo><mi>A</mi><mo>)</mo></mrow></mrow></mfrac><mi>adj</mi><mrow><mo>(</mo><mi>A</mi><mo>)</mo></mrow></math></dd>
  <dt>Linear system, det(A) ≠ 0</dt>
  <dd><math display="block"><mi>A</mi><mi mathvariant="bold">x</mi><mo>=</mo><mi mathvariant="bold">b</mi><mo>⇒</mo><mi mathvariant="bold">x</mi><mo>=</mo><msup><mi>A</mi><mrow><mo>−</mo><mn>1</mn></mrow></msup><mi mathvariant="bold">b</mi></math></dd>
</dl>
