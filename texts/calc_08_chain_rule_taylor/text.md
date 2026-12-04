第07回で、多変数関数の本当の微分とは「1枚の接平面による一次近似」である**全微分**だと学びました。では、曲面の上を曲線に沿って歩いたり座標を変数変換したりしたとき、合成関数の微分は元の微分からどう計算できるのでしょうか。また、2回偏微分するときに「先に $x$、次に $y$」と「先に $y$、次に $x$」はいつでも一致するのでしょうか。本章では、**連鎖律（ヤコビ行列の積）**・**シュワルツの定理とペアノの反例**・**ヘッセ行列による多変数の2次テイラー展開**を1本の線でつなぎます。

このテキストは講義動画（第08回 前編・中編・後編）の内容を、動画を見なくても読めるように組み直したものです。各節の「▶」から、動画の対応する場面へ移動できます。

## 1. 学習目的

この章を終えたとき、次のことができるようになるのが目標です。

1. 外側の関数の**全微分可能性**を仮定して曲線版の**連鎖律**を証明でき、一般の合成写像の連鎖律を**ヤコビ行列の積** $J_{G\circ F}(a) = J_G(F(a))\,J_F(a)$ として計算できる。
2. 外側が偏微分可能だけでは連鎖律が成り立たないこと（反例 $\frac{xy}{x^2+y^2}$ と曲線 $(t, t)$）を説明できる。
3. 高次偏導関数の記号規約（$f_{xy} = (f_x)_y = \frac{\partial^2 f}{\partial y\partial x}$：先に $x$、次に $y$）と $C^k$ 級を正確に扱える。
4. 2重差分 $\Delta(h, k)$ と平均値の定理を用いて**シュワルツの定理**（混合2階偏導関数の順序交換）を証明でき、2階偏導関数の連続性が欠けると順序が一致しない**ペアノの反例**（$-1 \neq +1$）を計算できる。
5. 1変数関数 $g(t) = f(a + th)$ への帰着によって**多変数の2次テイラーの定理**を導き、対称な**ヘッセ行列** $H(a)$ と2次形式 $\frac{1}{2} h^\top H(a) h$ を用いた2次近似を計算できる。
6. ヤコビ行列の積やヘッセ行列の2次形式が、線型代数の表現行列・二次形式や第09回の極値判定とどう結び付くかを説明できる。

:::note 講義動画との対応
- 前編（連鎖律・変数変換・ヤコビ行列の積・仮定違反の反例）：[▶ 前編 0:26 から見る](video:calculus_08_1@0:26)
- 中編（高次偏導関数の順序規約・シュワルツの定理・ペアノの反例）：[▶ 中編 0:12 から見る](video:calculus_08_2@0:12)
- 後編（多変数のテイラーの定理・ヘッセ行列と2次形式・確認問題）：[▶ 後編 0:05 から見る](video:calculus_08_3@0:05)
:::

## 2. 前提知識

次の内容を使います。あやふやなところがあれば、先にリンク先の知識ノードを確認してください。

- **偏微分・全微分・ヤコビ行列**（[偏微分と全微分](node:total_differential)、第07回）：全微分の定義 $f(a+k) = f(a) + \nabla f(a)\cdot k + o(|k|)$ と、列ベクトル規約のヤコビ行列 $(J_F)_{ij} = \frac{\partial f_i}{\partial x_j}$ を使います。
- **1変数のテイラーの定理**（[テイラー展開とマクローリン展開](text:calc_03_taylor)、第03回）：2次のラグランジュ剰余つき展開

$$g(1) = g(0) + g'(0) + \frac{1}{2} g''(\theta) \qquad (0 < \theta < 1)$$

  を $g(t) = f(a + th)$ に適用して多変数版を導きます。
- **平均値の定理**（[平均値の定理とロピタルの定理](node:mean_value_theorem)、第02回）：シュワルツの定理の証明で、2重差分に対して横方向・縦方向に2回使います。
- **行列の積・対称行列と二次形式**（[行列と線形写像・逆行列](node:linear_algebra_matrix)、[固有値・対角化とスペクトル定理（二次形式）](node:eigen_quadratic_form)）：合成写像の表現行列は積 $J_G J_F$ に対応し、対称なヘッセ行列 $H(a)$ が作る2次形式 $h^\top H(a) h$ の定値性が次回の極値判定の土台になります。

## 3. 具体例：合成の変化率・偏微分の順序・2次近似

理論に入る前に、この回で扱う3つの柱を具体的な式と数値で確かめておきましょう。

1. **曲面の上を歩く変化率**：曲面 $f(x, y) = x^2 y$ の上を単位円 $(x(t), y(t)) = (\cos t, \sin t)$ に沿って動くとき、高さ $z(t) = \cos^2 t \sin t$ の変化率は直接微分して
   $$\frac{dz}{dt} = -2\cos t\sin^2 t + \cos^3 t$$
   です（$t = \frac{\pi}{4}$ で $-\frac{1}{2\sqrt{2}} \approx -0.354$）。実はこれは勾配 $\nabla f = (2xy, x^2)$ と速度 $(-\sin t, \cos t)$ の内積だけで求まります。
2. **2回偏微分する順番**：$f(x, y) = x^2 y^3$ を「先に $x$、次に $y$」で偏微分すると $2xy^3 \to 6xy^2$、「先に $y$、次に $x$」でも $3x^2 y^2 \to 6xy^2$ と一致します。しかし、どんな関数でも必ず一致するわけではありません。
3. **接平面の先の「曲がり方」**：$f(x, y) = e^x \sin y$ は原点 $(0, 0)$ で値 $0$、接平面は $z = y$ です。そこに2次の項 $xy$ を足した 2 次近似 $y + xy$ をとると、$(x, y) = (0.1, 0.2)$ では真の値 $e^{0.1}\sin 0.2 \approx 0.21956$ に対し、接平面 $0.2$ よりはるかに近い $0.22$ を与えます。

これら3つを厳密な定理・証明・反例とともに組み立てていきます。

## 4. 定義・基本概念

### 4.1 高次偏導関数・記号の順序規約（全回共通）・$C^k$ 級

[▶ 中編 0:12 から見る](video:calculus_08_2@0:12)

1階偏導関数 $f_x, f_y$ をさらに偏微分したものを**2階偏導関数**といい、同様に3階以上の**高次偏導関数**を定めます。ここで教科書によって順序の流儀が逆になることがあるため、本シリーズ全回で共通の記号規約を固定します。

:::definition 2階偏導関数の順序規約（全回共通）と $C^k$ 級
2変数関数 $f(x, y)$ の混合2階偏導関数を、次のように定める。
$$f_{xy} := (f_x)_y = \frac{\partial}{\partial y}\!\left(\frac{\partial f}{\partial x}\right) = \frac{\partial^2 f}{\partial y\,\partial x} \qquad (\text{先に } x\text{、次に } y)$$
$$f_{yx} := (f_y)_x = \frac{\partial}{\partial x}\!\left(\frac{\partial f}{\partial y}\right) = \frac{\partial^2 f}{\partial x\,\partial y} \qquad (\text{先に } y\text{、次に } x)$$
また同じ変数で2回微分したものを $f_{xx} = \frac{\partial^2 f}{\partial x^2},\ f_{yy} = \frac{\partial^2 f}{\partial y^2}$ と書く。

開集合 $U \subset \mathbb{R}^n$ 上で $f$ の **$k$ 階までのすべての偏導関数が存在して連続**であるとき、$f$ は $U$ 上で **$C^k$ 級**であるという。すべての自然数 $k$ に対して $C^k$ 級であるとき **$C^\infty$ 級**という。
:::

覚え方のコツは、**下付き表記 $f_{xy}$ は左から読む（先に $x$、次に $y$）**、**分数表記 $\frac{\partial^2 f}{\partial y\,\partial x}$ は演算子 $\frac{\partial}{\partial y}\!\left(\frac{\partial f}{\partial x}\right)$ の略なので右から読む（先に $x$、次に $y$）**ことです。逆の流儀をとる教科書もあるため、文献を読む際は最初に確認する習慣をつけましょう。

### 4.2 ヘッセ行列と 2 次形式

[▶ 後編 1:07 から見る](video:calculus_08_3@1:07)

2階偏導関数をすべて並べた行列が、多変数テイラー展開の2次の項を支配します。

:::definition ヘッセ行列（Hessian matrix）
2階偏導関数をもつ関数 $f: U \to \mathbb{R}$（$U \subset \mathbb{R}^n$）の点 $a \in U$ における**ヘッセ行列** $H(a)$（$H_f(a)$ とも書く）を、$(i, j)$ 成分が $\dfrac{\partial^2 f}{\partial x_i\,\partial x_j}(a)$ である $n \times n$ 行列で定める。2変数のときは
$$H(a) = \begin{pmatrix} f_{xx}(a) & f_{yx}(a) \\ f_{xy}(a) & f_{yy}(a) \end{pmatrix}$$
である。$f$ が $C^2$ 級ならば次節のシュワルツの定理より $f_{xy}(a) = f_{yx}(a)$ となり、**ヘッセ行列 $H(a)$ は対称行列**になる。
:::

$C^2$ 級の2変数関数では、変位ベクトル $h = (h_1, h_2)^\top$ に対してヘッセ行列が定める2次形式 $\frac{1}{2} h^\top H(a) h$ は
$$\frac{1}{2} h^\top H(a) h = \frac{1}{2}\Bigl(f_{xx}(a)\,h_1^2 + 2 f_{xy}(a)\,h_1 h_2 + f_{yy}(a)\,h_2^2\Bigr)$$
と展開されます。1次の項 $\nabla f(a)\cdot h$ が接平面の傾きを決めるのに対し、2次の項 $\frac{1}{2} h^\top H(a) h$ は曲面の「椀型・山型・鞍型」といった曲がり方を決めます。この対称行列と二次形式は[固有値・対角化とスペクトル定理（二次形式）](node:eigen_quadratic_form)（線型代数 第10回・第12回）と直結し、第09回（[極値・陰関数定理・ラグランジュ未定乗数法](node:extrema_lagrange)）で極小・極大・鞍点を判定する主役になります。

## 5. 定理・公式

### 5.1 連鎖律（曲線版・変数変換・ヤコビ行列の積）

[▶ 前編 0:26 から見る](video:calculus_08_1@0:26) / [▶ 前編 3:19 から見る](video:calculus_08_1@3:19)

:::theorem 連鎖律（曲線版）
関数 $f: U \to \mathbb{R}$（$U \subset \mathbb{R}^n$）が点 $a = \gamma(t_0)$ で**全微分可能**であり、曲線 $\gamma(t) = (x_1(t), \dots, x_n(t))$ の各成分が $t = t_0$ で微分可能ならば、合成関数 $z(t) = f(\gamma(t))$ は $t = t_0$ で微分可能であり、
$$\frac{dz}{dt}(t_0) = \sum_{i=1}^n \frac{\partial f}{\partial x_i}(a)\,x_i'(t_0) = \nabla f(a) \cdot \gamma'(t_0)$$
が成り立つ。特に2変数では $\dfrac{d}{dt}f(x(t), y(t)) = \dfrac{\partial f}{\partial x}\dfrac{dx}{dt} + \dfrac{\partial f}{\partial y}\dfrac{dy}{dt}$ である。
:::

変数変換 $z = g(u, v),\ u = u(x, y),\ v = v(x, y)$ で $\frac{\partial z}{\partial x}$ を求めるときは $y$ を固定するので、曲線版の連鎖律そのものから
$$\frac{\partial z}{\partial x} = \frac{\partial g}{\partial u}\frac{\partial u}{\partial x} + \frac{\partial g}{\partial v}\frac{\partial v}{\partial x}, \qquad \frac{\partial z}{\partial y} = \frac{\partial g}{\partial u}\frac{\partial u}{\partial y} + \frac{\partial g}{\partial v}\frac{\partial v}{\partial y}$$
が得られます。曲線版も変数変換も、すべて次の行列の積に統一されます。

:::theorem 一般の連鎖律（ヤコビ行列の積）
写像 $F: U \to \mathbb{R}^m$（$U \subset \mathbb{R}^n$）が点 $a \in U$ で全微分可能、写像 $G: V \to \mathbb{R}^k$（$F(U) \subset V \subset \mathbb{R}^m$）が点 $b = F(a)$ で全微分可能ならば、合成写像 $G \circ F: U \to \mathbb{R}^k$ も点 $a$ で全微分可能であり、そのヤコビ行列は
$$J_{G \circ F}(a) = J_G\bigl(F(a)\bigr) \cdot J_F(a)$$
で与えられる（$k \times m$ 行列と $m \times n$ 行列の積として $k \times n$ 行列になる）。
:::

第07回でヤコビ行列を線型代数と同じ**列ベクトル規約**に揃えたご利益がここに現れます。合成写像の表現行列が行列の積になるのと完全に同じ順序（$G$ が左、$F$ が右）で成り立ちます。曲線版は $k = 1,\ m = 2,\ n = 1$ の特別な場合であり、$1 \times 2$ 行列 $\nabla f$ と $2 \times 1$ 列ベクトル $(x', y')^\top$ の積にほかなりません。

:::warning 外側が「偏微分可能」だけでは連鎖律が崩れる
[▶ 前編 4:07 から見る](video:calculus_08_1@4:07)

連鎖律の仮定で**外側の関数 $f$ が全微分可能であること**は外せません。$f(x, y) = \dfrac{xy}{x^2 + y^2}$（$f(0, 0) = 0$）は原点で両偏微分が $0$ で存在しますが全微分不可能であり、滑らかな曲線 $(x(t), y(t)) = (t, t)$ と合成した $g(t) = f(t, t)$ は $t \neq 0$ で $1/2$、$t = 0$ で $0$ となって $t = 0$ で不連続・微分不可能になります。形式的に連鎖律へ代入した $0 \cdot 1 + 0 \cdot 1 = 0$ とまったく食い違います（第6節 6.1・第7節 図2）。実戦では外側が $C^1$ 級であることを確認して使います。
:::

### 5.2 シュワルツの定理とヤングの定理

[▶ 中編 1:17 から見る](video:calculus_08_2@1:17)

:::theorem シュワルツの定理（Schwarz's theorem）
関数 $f(x, y)$ の混合2階偏導関数 $f_{xy}, f_{yx}$ が点 $(a, b)$ のある近傍で存在し、かつ**点 $(a, b)$ で連続**であるならば、
$$f_{xy}(a, b) = f_{yx}(a, b) \qquad \left(\text{すなわち } \frac{\partial^2 f}{\partial y\,\partial x}(a, b) = \frac{\partial^2 f}{\partial x\,\partial y}(a, b)\right)$$
が成り立つ。特に $f$ が開集合 $U$ 上で $C^2$ 級ならば、$U$ のすべての点で $f_{xy} = f_{yx}$ である。
:::

さらに2階偏導関数の連続性を弱めた次の定理も知られています（本回では主張のみ紹介）。

:::theorem ヤングの定理（Young's theorem・主張のみ）
関数 $f(x, y)$ の1階偏導関数 $f_x, f_y$ が点 $(a, b)$ のある近傍で存在し、かつ点 $(a, b)$ で**全微分可能**であるならば、2階偏導関数の連続性を仮定しなくても $f_{xy}(a, b) = f_{yx}(a, b)$ が成り立つ。
:::

:::warning 2階偏導関数の連続性が欠けると順序が入れ替わらない（ペアノの反例）
[▶ 中編 3:13 から見る](video:calculus_08_2@3:13)

$f(x, y) = \dfrac{xy(x^2 - y^2)}{x^2 + y^2}$（$f(0, 0) = 0$）は原点を含め $C^1$ 級ですが、原点での混合2階偏微分は $f_{xy}(0, 0) = -1$、$f_{yx}(0, 0) = +1$ となり一致しません。原因は2階偏導関数が原点で不連続であり、シュワルツの定理の仮定（およびヤングの定理の仮定）を満たさないことです（第6節 6.2 で完全に計算します）。
:::

### 5.3 多変数のテイラーの定理（2次展開）

[▶ 後編 0:05 から見る](video:calculus_08_3@0:05)

:::theorem 多変数の2次テイラーの定理
開集合 $U \subset \mathbb{R}^n$ 上で $f$ が $C^2$ 級であり、点 $a \in U$ と変位 $h \in \mathbb{R}^n$ を結ぶ線分 $\{a + th : 0 \le t \le 1\}$ が $U$ に含まれるとする。このとき、
1. **ラグランジュ剰余形**：ある $\theta \in (0, 1)$ が存在して
   $$f(a + h) = f(a) + \nabla f(a) \cdot h + \frac{1}{2} h^\top H(a + \theta h)\, h$$
2. **ペアノ剰余（$o(|h|^2)$）形**：$h \to 0$ のとき
   $$f(a + h) = f(a) + \nabla f(a) \cdot h + \frac{1}{2} h^\top H(a)\, h + o(|h|^2)$$
   が成り立つ。
:::

一般に $f$ が $C^m$ 級であれば、方向微分作用素 $h \cdot \nabla = \sum_{i=1}^n h_i \frac{\partial}{\partial x_i}$ を用いて $f(a+h) = \sum_{k=0}^{m-1} \frac{1}{k!}(h\cdot\nabla)^k f(a) + \frac{1}{m!}(h\cdot\nabla)^m f(a+\theta h)$ と $m$ 次へ拡張できます（補足）。ただし応用で最も重要なのは、曲面の傾きと曲がり方を完全に記述する2次展開です。

## 6. 導出・証明

### 6.1 連鎖律の証明と仮定違反の反例

:::proof 連鎖律（曲線版）の証明
点 $a = \gamma(t_0)$ における $f$ の全微分可能性より、変位 $k \in \mathbb{R}^n$ に対して
$$f(a + k) - f(a) = \nabla f(a) \cdot k + r(k)$$
と書け、関数 $\eta(k)$ を $\eta(k) := \frac{r(k)}{|k|}$（$k \neq 0$）、$\eta(0) := 0$ と定めれば $\lim_{k \to 0} \eta(k) = 0$ かつすべての $k$ で $r(k) = \eta(k)\,|k|$ が成り立つ。

ここで $k(t) := \gamma(t) - \gamma(t_0)$ とおき、$t \neq t_0$ に対して両辺を $t - t_0$ で割ると、
$$\frac{f(\gamma(t)) - f(\gamma(t_0))}{t - t_0} = \nabla f(a) \cdot \frac{k(t)}{t - t_0} + \eta\bigl(k(t)\bigr)\,\frac{|k(t)|}{t - t_0}$$
となる。$\gamma$ は $t_0$ で微分可能だから $t \to t_0$ のとき $\frac{k(t)}{t - t_0} \to \gamma'(t_0)$、したがって
- 第1項は $\nabla f(a) \cdot \gamma'(t_0)$ に収束する。
- 第2項では、$\gamma$ の連続性より $k(t) \to 0$ ゆえ $\eta(k(t)) \to 0$、一方 $\left|\frac{|k(t)|}{t - t_0}\right| = \left|\frac{k(t)}{t - t_0}\right| \to |\gamma'(t_0)|$ と有界なので、積は $0$ に収束する（$k(t) = 0$ となる点でも $\eta(0) = 0$ により第2項は $0$）。

以上より $\dfrac{d}{dt}f(\gamma(t))\Big|_{t=t_0} = \nabla f(a) \cdot \gamma'(t_0)$ が証明された。∎
:::

**一般の行列形 $J_{G \circ F}(a) = J_G(F(a))\,J_F(a)$ の導出方針**：$b = F(a)$ とおき、$F(a + h) = b + J_F(a)h + r_1(h)$（$r_1(h) = o(|h|)$）および $G(b + k) = G(b) + J_G(b)k + r_2(k)$（$r_2(k) = o(|k|)$）に $k = J_F(a)h + r_1(h)$ を代入すると、
$$(G \circ F)(a + h) - (G \circ F)(a) = J_G(b) J_F(a) h + \underbrace{J_G(b) r_1(h) + r_2\bigl(J_F(a)h + r_1(h)\bigr)}_{R(h)}$$
となる。$|J_G(b) r_1(h)| / |h| \to 0$、また $|k| \le (\|J_F(a)\| + 1)|h|$（十分小さい $h$）より $|r_2(k)|/|h| = (|r_2(k)|/|k|)(|k|/|h|) \to 0$ なので $R(h) = o(|h|)$ となり、$J_{G \circ F}(a) = J_G(b) J_F(a)$ が従う。

:::proof 反例：外側が偏微分可能だけでは連鎖律が成り立たない
[▶ 前編 4:07 から見る](video:calculus_08_1@4:07)

$f(x, y) = \dfrac{xy}{x^2 + y^2}$（$(x, y) \neq (0, 0)$）、$f(0, 0) = 0$ とし、曲線 $\gamma(t) = (t, t)$（$\gamma'(t) = (1, 1)$）と合成する。
- 第07回で確認したとおり、$f_x(0, 0) = f_y(0, 0) = 0$ であるから、形式的に連鎖律の右辺を計算すると $f_x(0, 0)\cdot 1 + f_y(0, 0)\cdot 1 = 0$ となる。
- しかし実際の合成関数 $g(t) := f(t, t)$ は、$t \neq 0$ で $g(t) = \frac{t^2}{2t^2} = \frac{1}{2}$、$t = 0$ で $g(0) = f(0, 0) = 0$ である。よって $g(t)$ は $t = 0$ で不連続であり微分すら存在しない。

したがって外側の全微分可能性は本質的な仮定である。∎
:::

### 6.2 シュワルツの定理の証明とペアノの反例

:::proof シュワルツの定理の証明（2重差分と平均値の定理）
[▶ 中編 2:04 から見る](video:calculus_08_2@2:04)

点 $(a, b)$ の近傍内の十分小さい $h \neq 0,\ k \neq 0$ に対し、長方形の4頂点で作る**2重差分**を
$$\Delta(h, k) := f(a + h, b + k) - f(a + h, b) - f(a, b + k) + f(a, b)$$
とおく。同じ $\Delta(h, k)$ を2通りの順番で書き換える。

1. **先に $x$、次に $y$**：$\varphi(x) := f(x, b + k) - f(x, b)$ とおくと $\Delta(h, k) = \varphi(a + h) - \varphi(a)$。[平均値の定理](node:mean_value_theorem)よりある $\theta_1 \in (0, 1)$ が存在して
   $$\Delta(h, k) = h\,\varphi'(a + \theta_1 h) = h\bigl[f_x(a + \theta_1 h,\, b + k) - f_x(a + \theta_1 h,\, b)\bigr]$$
   さらに $x = a + \theta_1 h$ を固定した $y$ の関数 $f_x(a + \theta_1 h, y)$ に平均値の定理を適用すると、ある $\theta_2 \in (0, 1)$ が存在して
   $$\Delta(h, k) = hk\,f_{xy}(a + \theta_1 h,\, b + \theta_2 k)$$
2. **先に $y$、次に $x$**：$\psi(y) := f(a + h, y) - f(a, y)$ とおくと $\Delta(h, k) = \psi(b + k) - \psi(b)$。同様にまず $y$ について、次に $x$ について平均値の定理を適用すると、ある $\eta_1, \eta_2 \in (0, 1)$ が存在して
   $$\Delta(h, k) = kh\,f_{yx}(a + \eta_1 h,\, b + \eta_2 k)$$

両辺を $hk \neq 0$ で割れば
$$f_{xy}(a + \theta_1 h,\, b + \theta_2 k) = \frac{\Delta(h, k)}{hk} = f_{yx}(a + \eta_1 h,\, b + \eta_2 k)$$
を得る。ここで $(h, k) \to (0, 0)$ とすると $(a + \theta_1 h, b + \theta_2 k) \to (a, b)$ かつ $(a + \eta_1 h, b + \eta_2 k) \to (a, b)$ であり、仮定の「点 $(a, b)$ における $f_{xy}, f_{yx}$ の連続性」から左辺は $f_{xy}(a, b)$、右辺は $f_{yx}(a, b)$ に収束する。よって $f_{xy}(a, b) = f_{yx}(a, b)$。

（数値確認：$f(x, y) = x^2 y^3$ の点 $(a, b) = (1, 1)$ で $h = k = 0.1$ とすると $\frac{\Delta(0.1, 0.1)}{0.01} = \frac{1.1^2\cdot 1.1^3 - 1.1^2 - 1.1^3 + 1}{0.01} = \frac{1.21 \cdot 1.331 - 1.21 - 1.331 + 1}{0.01} = 6.951$ となり、真の混合2階偏微分 $f_{xy}(1, 1) = 6$ に近づく。）∎
:::

:::proof ペアノの反例：$f(x, y) = \dfrac{xy(x^2 - y^2)}{x^2 + y^2}$（$f(0,0)=0$）
[▶ 中編 3:13 から見る](video:calculus_08_2@3:13)

1. **$y$ 軸上での $x$ 偏微分**：$y \neq 0$ のとき $f(0, y) = 0$ なので
   $$f_x(0, y) = \lim_{h \to 0}\frac{f(h, y) - f(0, y)}{h} = \lim_{h \to 0}\frac{y(h^2 - y^2)}{h^2 + y^2} = \frac{-y^3}{y^2} = -y$$
   また $y = 0$ では $f(h, 0) = 0$ より $f_x(0, 0) = 0 = -0$。ゆえにすべての $y \in \mathbb{R}$ で $f_x(0, y) = -y$。
2. **$x$ 軸上での $y$ 偏微分**：同様に $x \neq 0$ のとき $f(x, 0) = 0$ なので
   $$f_y(x, 0) = \lim_{k \to 0}\frac{f(x, k) - f(x, 0)}{k} = \lim_{k \to 0}\frac{x(x^2 - k^2)}{x^2 + k^2} = \frac{x^3}{x^2} = +x$$
   また $x = 0$ でも $f_y(0, 0) = 0$。ゆえにすべての $x \in \mathbb{R}$ で $f_y(x, 0) = +x$。
3. **原点での混合2階偏微分**：規約どおりに計算すると
   $$f_{xy}(0, 0) = \left.\frac{\partial}{\partial y}f_x(0, y)\right|_{y=0} = \left.\frac{d}{dy}(-y)\right|_{y=0} = -1$$
   $$f_{yx}(0, 0) = \left.\frac{\partial}{\partial x}f_y(x, 0)\right|_{x=0} = \left.\frac{d}{dx}(+x)\right|_{x=0} = +1$$
   となり、$-1 \neq +1$ で一致しない。

なお $(x, y) \neq (0, 0)$ で $f_x, f_y$ を直接計算すると分子が3次・分母が2次（全体で距離の1乗）なので $f_x, f_y \to 0$（$(x,y)\to(0,0)$）となり、実は $f$ は $C^1$ 級である。一方、$(x, y) \neq (0, 0)$ での混合2階偏導関数 $f_{xy}(x, y) = \frac{x^6 + 9x^4 y^2 - 9x^2 y^4 - y^6}{(x^2 + y^2)^3}$ は $y = 0$ に沿って $+1$、$x = 0$ に沿って $-1$ に近づくため原点で不連続であり、シュワルツの定理の仮定を満たしていない。∎
:::

### 6.3 多変数のテイラーの定理の証明

:::proof 定理 5.3 の証明（1変数関数への帰着）
[▶ 後編 0:05 から見る](video:calculus_08_3@0:05)

$g(t) := f(a + th)$（$0 \le t \le 1$）とおくと、$g(0) = f(a),\ g(1) = f(a + h)$ である。2変数の場合で書く（$n$ 変数でも添字の和にするだけで同じ）。

1. **1階微分**：$f$ は $C^2$ 級（特に全微分可能）なので、曲線版の連鎖律より
   $$g'(t) = \nabla f(a + th) \cdot h = f_x(a + th)\,h_1 + f_y(a + th)\,h_2$$
2. **2階微分**：$f_x, f_y$ も $C^1$ 級ゆえ全微分可能なので、もう一度連鎖律を適用し、シュワルツの定理 $f_{xy} = f_{yx}$ で混合項をまとめると
   $$g''(t) = \bigl(f_{xx}\,h_1 + f_{xy}\,h_2\bigr)h_1 + \bigl(f_{yx}\,h_1 + f_{yy}\,h_2\bigr)h_2 = f_{xx} h_1^2 + 2 f_{xy} h_1 h_2 + f_{yy} h_2^2 = h^\top H(a + th)\,h$$
3. **1変数テイラーの定理の適用**：第03回の[テイラーの定理](text:calc_03_taylor)（2次・ラグランジュ剰余）よりある $\theta \in (0, 1)$ が存在して $g(1) = g(0) + g'(0) + \frac{1}{2}g''(\theta)$ となるから、
   $$f(a + h) = f(a) + \nabla f(a)\cdot h + \frac{1}{2} h^\top H(a + \theta h)\,h$$
4. **$o(|h|^2)$ 形の導出**：上式から $\frac{1}{2} h^\top H(a)\,h$ を引き戻すと、剰余は
   $$R_2(h) = \frac{1}{2} h^\top \bigl(H(a + \theta h) - H(a)\bigr) h$$
   各成分 $|h_i h_j| \le |h|^2$ なので $\frac{|R_2(h)|}{|h|^2} \le \frac{1}{2}\sum_{i,j} \bigl|H_{ij}(a + \theta h) - H_{ij}(a)\bigr|$。$f \in C^2$ より $h \to 0$ で各成分差が $0$ に収束するから $R_2(h) = o(|h|^2)$ である。∎
:::

## 7. 図解・グラフ

:::figure{src="figures/chain_rule_grid.svg" alt="連鎖律の変数依存グラフ・ヤコビ行列の積と変数変換 u = x + y, v = x - y の格子図"}
**図1** 左は $z = g(u(x,y), v(x,y))$ の変数依存関係とヤコビ行列の積 $J_{G\circ F}(a) = J_G(F(a))\,J_F(a)$。右は変数変換 $(u, v) = (x+y, x-y)$ による格子の像。$x$ を $+1$ 動かすと $(u, v)$ は $(+1, +1)$ へ、$y$ を $+1$ 動かすと $(+1, -1)$ へ進み、$z_x = g_u + g_v,\ z_y = g_u - g_v$ の符号と一致する。
:::

:::figure{src="figures/schwarz_double_diff.svg" alt="シュワルツの定理の 2 重差分長方形と連鎖律仮定違反の反例グラフ"}
**図2** 左はシュワルツの定理で使う2重差分 $\Delta(h, k)$ の4頂点と、平均値の定理で現れる2つの内部点 $(a+\theta_1 h, b+\theta_2 k)$・$(a+\eta_1 h, b+\eta_2 k)$。右は連鎖律の仮定違反の反例 $g(t) = f(t, t)$（$f = \frac{xy}{x^2+y^2}$）。$t = 0$ で値が $1/2$ から $0$ へ飛び不連続になるため、形式的な連鎖律の答え $0$（青破線）と食い違う。
:::

:::figure{src="figures/peano_counterexample.svg" alt="ペアノの反例 xy(x^2-y^2)/(x^2+y^2) の 3D 曲面と座標軸上の 1 階偏導関数グラフ"}
**図3** 左はペアノの反例 $f(x,y) = \frac{xy(x^2-y^2)}{x^2+y^2}$ の曲面。原点付近で $x$ 軸と $y$ 軸の周りに逆向きのねじれがぶつかっている。右は軸上の1階偏導関数 $f_x(0, s) = -s$（赤、傾き $-1$）と $f_y(s, 0) = +s$（青、傾き $+1$）。原点での傾きが $-1 \neq +1$ と一致しない。
:::

:::figure{src="figures/taylor_2nd_approx.svg" alt="e^x sin y と 2 次テイラー近似 y + xy の 3D 曲面比較と等高線図"}
**図4** 左は $z = e^x \sin y$（青曲面）と原点での2次テイラー近似 $z = y + xy$（橙ワイヤーフレーム）。右は原点付近の等高線の重ね合わせ。1次の接平面 $z = y$ に2次形式 $xy$ を加えることで、双曲放物面状のねじれまで密着して再現されている。
:::

## 8. 応用例

### 8.1 連鎖律の実戦計算（曲線・変数変換・ヤコビ行列の積）

:::example 例1（曲線版の連鎖律）：$f(x, y) = x^2 y$ と単位円 $(\cos t, \sin t)$
[▶ 前編 1:18 から見る](video:calculus_08_1@1:18)

$f$ は多項式で全微分可能であり、$f_x = 2xy,\ f_y = x^2$、また $x'(t) = -\sin t,\ y'(t) = \cos t$。連鎖律より
$$\frac{dz}{dt} = 2xy(-\sin t) + x^2(\cos t) = -2\cos t\sin^2 t + \cos^3 t$$
直接代入 $z(t) = \cos^2 t \sin t$ を積の微分で計算しても $2\cos t(-\sin t)\sin t + \cos^2 t \cos t = -2\cos t\sin^2 t + \cos^3 t$ と完全一致する。$t = \frac{\pi}{4}$ では $\cos\frac{\pi}{4} = \sin\frac{\pi}{4} = \frac{1}{\sqrt{2}}$ より $-2\left(\frac{1}{\sqrt{2}}\right)^3 + \left(\frac{1}{\sqrt{2}}\right)^3 = -\frac{1}{2\sqrt{2}} \approx -0.354$ である。
:::

:::example 例2（変数変換の連鎖律）：$u = x + y,\ v = x - y$
[▶ 前編 2:14 から見る](video:calculus_08_1@2:14)

$z = g(u, v)$ で $u = x + y,\ v = x - y$ のとき、$u_x = 1,\ v_x = 1,\ u_y = 1,\ v_y = -1$ より
$$\frac{\partial z}{\partial x} = \frac{\partial g}{\partial u} + \frac{\partial g}{\partial v}, \qquad \frac{\partial z}{\partial y} = \frac{\partial g}{\partial u} - \frac{\partial g}{\partial v}$$
検算として $g(u, v) = u^2 v$ をとると、$g_u = 2uv,\ g_v = u^2$ なので連鎖律では
$$\frac{\partial z}{\partial x} = 2uv + u^2 = 2(x^2 - y^2) + (x + y)^2 = 3x^2 + 2xy - y^2$$
一方、直接展開 $z = (x+y)^2(x-y) = x^3 + x^2 y - x y^2 - y^3$ を $x$ で偏微分しても $3x^2 + 2xy - y^2$ となり一致する（図1 右）。この変数変換は1次元波動方程式 $z_{xx} - z_{yy} = 0$ を $4 g_{uv} = 0$ へ簡単化する際にも使われる（第9節 問5）。
:::

:::example 例3（合成写像のヤコビ行列の積）：$F(x, y) = (x + y,\, xy),\ G(u, v) = (u^2,\, u - v)$
$J_F(x, y) = \begin{pmatrix} 1 & 1 \\ y & x \end{pmatrix}$、$J_G(u, v) = \begin{pmatrix} 2u & 0 \\ 1 & -1 \end{pmatrix}$ である。$u = x + y,\ v = xy$ を代入して行列の積をとると、
$$J_{G \circ F}(x, y) = \begin{pmatrix} 2(x + y) & 0 \\ 1 & -1 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ y & x \end{pmatrix} = \begin{pmatrix} 2(x + y) & 2(x + y) \\ 1 - y & 1 - x \end{pmatrix}$$
直接合成 $(G \circ F)(x, y) = \bigl((x + y)^2,\ x + y - xy\bigr)$ のヤコビ行列と完全に一致する（[▶ 前編 5:01](video:calculus_08_1@5:01)）。
:::

### 8.2 多変数テイラー展開とヘッセ行列の計算

:::example 例4：$f(x, y) = e^x \sin y$ の原点 $(0, 0)$ における2次テイラー展開
[▶ 後編 1:56 から見る](video:calculus_08_3@1:56)

$f(0, 0) = 0$。1階偏導関数は $f_x = e^x \sin y,\ f_y = e^x \cos y$ なので $\nabla f(0, 0) = (0, 1)$。2階偏導関数は
$$f_{xx} = e^x \sin y \to 0, \qquad f_{xy} = f_{yx} = e^x \cos y \to 1, \qquad f_{yy} = -e^x \sin y \to 0$$
よってヘッセ行列は $H(0, 0) = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ であり、2次展開は
$$e^x \sin y = 0 + (0\cdot x + 1\cdot y) + \frac{1}{2}(0\cdot x^2 + 2\cdot 1\cdot xy + 0\cdot y^2) + o(x^2 + y^2) = y + xy + o(x^2 + y^2)$$
1変数展開の積 $(1 + x + \frac{x^2}{2} + \cdots)(y - \frac{y^3}{6} + \cdots) = y + xy + \frac{x^2 y}{2} - \frac{y^3}{6} + \cdots$ の2次までの項とも完全に一致する（図4）。

さらに $h = (1, 2)$ について2次形式を検算すると $h^\top H(0, 0) h = 2 \cdot 1 \cdot 2 = 4$。一方 $g(t) = f(t, 2t) = e^t \sin 2t$ を直接微分すると $g'(t) = e^t(\sin 2t + 2\cos 2t)$、$g''(t) = e^t(-3\sin 2t + 4\cos 2t)$ より $g''(0) = 4$ でぴったり一致する。
:::

ここでヘッセ行列 $H(0, 0) = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ の固有値は $+1$ と $-1$（異符号＝不定）であり、2次形式 $xy$ は正にも負にもなる鞍（双曲放物面）の形を作ります。次回の第09回では、勾配が $0$ の停留点（$\nabla f(a) = 0$）で $f(a+h) - f(a) \approx \frac{1}{2} h^\top H(a) h$ となることを使い、[固有値・対角化とスペクトル定理（二次形式）](node:eigen_quadratic_form)の定値性によって極小・極大・鞍点を判定します（[▶ 中編 4:39](video:calculus_08_2@4:39)）。

### 8.3 Python（sympy）で連鎖律・ペアノの反例・ヘッセ行列を確かめる

:::code{lang="python" title="Python（sympy）でヤコビ行列の積・ペアノの反例・ヘッセ行列を検算する"}
```python
import sympy as sp

x, y, u, v = sp.symbols("x y u v", real=True)

# 1. ヤコビ行列の積 J(G∘F) = J_G(F) * J_F
F = sp.Matrix([x + y, x * y])
G = sp.Matrix([u**2, u - v])
lhs = G.subs({u: F[0], v: F[1]}).jacobian([x, y])
rhs = G.jacobian([u, v]).subs({u: F[0], v: F[1]}) * F.jacobian([x, y])
print("J(G∘F) == J_G·J_F :", sp.simplify(lhs - rhs) == sp.zeros(2))

# 2. ペアノの反例 f_xy(0,0) = -1 != +1 = f_yx(0,0)
fP = x * y * (x**2 - y**2) / (x**2 + y**2)
fx0y = sp.simplify(sp.diff(fP, x).subs(x, 0))
fyx0 = sp.simplify(sp.diff(fP, y).subs(y, 0))
print("Peano f_xy(0,0), f_yx(0,0) =", sp.diff(fx0y, y), sp.diff(fyx0, x))

# 3. f = e^x sin y の原点でのヘッセ行列と2次近似
f = sp.exp(x) * sp.sin(y)
H0 = sp.hessian(f, (x, y)).subs({x: 0, y: 0})
h = sp.Matrix([x, y])
grad0 = sp.Matrix([sp.diff(f, x), sp.diff(f, y)]).subs({x: 0, y: 0})
quad = sp.expand(f.subs({x: 0, y: 0}) + grad0.dot(h) + (h.T * H0 * h)[0] / 2)
print("H(0,0) =", H0.tolist(), " 2次近似 =", quad)
```
:::

これを実行すると、`J(G∘F) == J_G·J_F : True`、`Peano f_xy(0,0), f_yx(0,0) = -1 1`、`H(0,0) = [[0, 1], [1, 0]]  2次近似 = x*y + y` が出力されます。

## 9. 演習問題と解答

まず自分で解いてから、「解答を見る」を開いてください。問1〜問3 は講義の確認問題です（出題：[▶ 後編 2:50 から見る](video:calculus_08_3@2:50)、解答：問1 [▶ 後編 3:37](video:calculus_08_3@3:37)・問2 [▶ 後編 4:12](video:calculus_08_3@4:12)・問3 [▶ 後編 4:47](video:calculus_08_3@4:47)）。問4〜問7 は理解を深めるための追加問題です。

:::exercise{id="q1"} 問1（講義の確認問題1：極座標の連鎖律）
$z = f(x, y)$（$f$ は全微分可能）に極座標 $x = r\cos\theta,\ y = r\sin\theta$ を代入するとき、$\dfrac{\partial z}{\partial r}$ と $\dfrac{\partial z}{\partial \theta}$ を $\dfrac{\partial f}{\partial x},\ \dfrac{\partial f}{\partial y}$ で表せ。また $f(x, y) = x^2 y$ で直接微分と一致することを確かめよ。

:::solution
**答え**：
$$\frac{\partial z}{\partial r} = \cos\theta\,\frac{\partial f}{\partial x} + \sin\theta\,\frac{\partial f}{\partial y}, \qquad \frac{\partial z}{\partial \theta} = -r\sin\theta\,\frac{\partial f}{\partial x} + r\cos\theta\,\frac{\partial f}{\partial y}$$

$\frac{\partial x}{\partial r} = \cos\theta,\ \frac{\partial y}{\partial r} = \sin\theta,\ \frac{\partial x}{\partial \theta} = -r\sin\theta,\ \frac{\partial y}{\partial \theta} = r\cos\theta$ だから、変数変換の連鎖律（行列形では $(f_x, f_y)$ に極座標のヤコビ行列を右から掛ける）より直ちに上式を得る。

**検算（$f = x^2 y$）**：直接代入すると $z = r^3 \cos^2\theta \sin\theta$ より $z_r = 3r^2 \cos^2\theta \sin\theta$、$z_\theta = r^3(-2\cos\theta\sin^2\theta + \cos^3\theta)$。一方 $f_x = 2xy = 2r^2\cos\theta\sin\theta,\ f_y = x^2 = r^2\cos^2\theta$ を公式へ代入すると、
- $z_r = \cos\theta(2r^2\cos\theta\sin\theta) + \sin\theta(r^2\cos^2\theta) = 3r^2\cos^2\theta\sin\theta$
- $z_\theta = -r\sin\theta(2r^2\cos\theta\sin\theta) + r\cos\theta(r^2\cos^2\theta) = r^3(-2\cos\theta\sin^2\theta + \cos^3\theta)$

となりどちらも完全に一致する。
:::
:::

:::exercise{id="q2"} 問2（講義の確認問題2：混合2階偏導関数の一致）
$f(x, y) = x^3 y + e^{xy}$ について、$f_{xy}$ と $f_{yx}$ をそれぞれ計算し、一致することを確かめよ。

:::solution
**答え：$f_{xy} = f_{yx} = 3x^2 + e^{xy} + xy\,e^{xy}$。**

1. **先に $x$、次に $y$（$f_{xy} = \frac{\partial^2 f}{\partial y\,\partial x}$）**：
   $$f_x = 3x^2 y + y e^{xy} \implies f_{xy} = 3x^2 + \bigl(1\cdot e^{xy} + y\cdot x e^{xy}\bigr) = 3x^2 + e^{xy} + xy\,e^{xy}$$
2. **先に $y$、次に $x$（$f_{yx} = \frac{\partial^2 f}{\partial x\,\partial y}$）**：
   $$f_y = x^3 + x e^{xy} \implies f_{yx} = 3x^2 + \bigl(1\cdot e^{xy} + x\cdot y e^{xy}\bigr) = 3x^2 + e^{xy} + xy\,e^{xy}$$

$y e^{xy}$ の $y$ 偏微分（および $x e^{xy}$ の $x$ 偏微分）で積の微分を忘れないことがポイント。$f$ は $C^\infty$ 級なのでシュワルツの定理どおり両者が一致する。
:::
:::

:::exercise{id="q3"} 問3（講義の確認問題3：2次テイラー展開）
$f(x, y) = \log(1 + x + 2y)$ の原点 $(0, 0)$ における2次のテイラー展開を求めよ。また $(x, y) = (0.1, 0.05)$ で近似値と真の値を比べよ。

:::solution
**答え**：
$$\log(1 + x + 2y) = x + 2y - \frac{x^2}{2} - 2xy - 2y^2 + o(x^2 + y^2)$$

値と1階・2階偏導関数を原点で評価する。
- $f(0, 0) = \log 1 = 0$
- $f_x = \frac{1}{1 + x + 2y} \to 1$、$f_y = \frac{2}{1 + x + 2y} \to 2$ より $\nabla f(0, 0) = (1, 2)$
- $f_{xx} = \frac{-1}{(1 + x + 2y)^2} \to -1$、$f_{xy} = \frac{-2}{(1 + x + 2y)^2} \to -2$、$f_{yy} = \frac{-4}{(1 + x + 2y)^2} \to -4$ より $H(0, 0) = \begin{pmatrix} -1 & -2 \\ -2 & -4 \end{pmatrix}$

したがって2次の項は $\frac{1}{2}(-x^2 - 4xy - 4y^2) = -\frac{x^2}{2} - 2xy - 2y^2$ となり、上式を得る。

**別解検算**：$u = x + 2y$ とおき、1変数の $\log(1 + u) = u - \frac{u^2}{2} + o(u^2)$ に代入すると $(x + 2y) - \frac{1}{2}(x + 2y)^2 = x + 2y - \frac{x^2}{2} - 2xy - 2y^2$ で一致。

**数値検算**：$(x, y) = (0.1, 0.05)$ のとき $u = 0.2$。真の値は $\log 1.2 \approx 0.1823$、2次近似は $0.2 - 0.02 = 0.18$ で誤差は約 $0.0023$ である。
:::
:::

:::exercise{id="q4"} 問4（曲線版の連鎖律）
$f(x, y) = e^{x^2 - y}$、$x(t) = t^2,\ y(t) = 2t$ のとき、合成関数 $z(t) = f(x(t), y(t))$ の導関数 $\dfrac{dz}{dt}$ を連鎖律で求め、$t = 1$ での値を求めよ。

:::solution
**答え：$\dfrac{dz}{dt} = (4t^3 - 2)e^{t^4 - 2t}$、$t = 1$ で $\dfrac{2}{e} \approx 0.736$。**

$f$ は $C^\infty$ 級で全微分可能であり、$f_x = 2x e^{x^2 - y},\ f_y = -e^{x^2 - y}$。また $x'(t) = 2t,\ y'(t) = 2$。連鎖律より
$$\frac{dz}{dt} = \bigl(2x e^{x^2 - y}\bigr)(2t) + \bigl(-e^{x^2 - y}\bigr)(2) = (4t^3 - 2)e^{t^4 - 2t}$$
直接 $z(t) = e^{t^4 - 2t}$ を微分しても一致する。$t = 1$ を代入すると $(4 - 2)e^{1 - 2} = \frac{2}{e} \approx 0.736$ である。
:::
:::

:::exercise{id="q5"} 問5（2階偏導関数の変数変換と波動方程式）
$g(u, v)$ が $C^2$ 級であるとき、変数変換 $u = x + y,\ v = x - y$ で定まる $z(x, y) = g(x + y, x - y)$ について、
$$\frac{\partial^2 z}{\partial x^2} - \frac{\partial^2 z}{\partial y^2} = 4\,\frac{\partial^2 g}{\partial v\,\partial u}$$
が成り立つことを示せ。

:::solution
**答え：連鎖律を2回適用し、シュワルツの定理 $g_{uv} = g_{vu}$ を使うと右辺に一致する。**

8.1 例2 より $z_x = g_u + g_v$、$z_y = g_u - g_v$。$g_u, g_v$ は $C^1$ 級なので、もう一度同じ変数変換の連鎖律を適用する。
- $z_{xx} = \frac{\partial}{\partial x}(g_u + g_v) = (g_{uu} + g_{uv}) + (g_{vu} + g_{vv})$
- $z_{yy} = \frac{\partial}{\partial y}(g_u - g_v) = (g_{uu} - g_{uv}) - (g_{vu} - g_{vv}) = g_{uu} - g_{uv} - g_{vu} + g_{vv}$

両辺の差をとると $g_{uu}$ と $g_{vv}$ が打ち消し合い、$g \in C^2$ よりシュワルツの定理 $g_{uv} = g_{vu}$ を用いて
$$z_{xx} - z_{yy} = 2 g_{uv} + 2 g_{vu} = 4 g_{uv} = 4\,\frac{\partial^2 g}{\partial v\,\partial u}$$
を得る。
:::
:::

:::exercise{id="q6"} 問6（非原点での2次テイラー展開）
$f(x, y) = x^2 y + y^3$ の点 $a = (1, 1)$ における勾配 $\nabla f(1, 1)$、ヘッセ行列 $H(1, 1)$、および $f(1 + h_1, 1 + h_2)$ の2次テイラー展開を求めよ。

:::solution
**答え**：$\nabla f(1, 1) = (2, 4)$、$H(1, 1) = \begin{pmatrix} 2 & 2 \\ 2 & 6 \end{pmatrix}$、
$$f(1 + h_1, 1 + h_2) = 2 + 2h_1 + 4h_2 + h_1^2 + 2h_1 h_2 + 3h_2^2 + o(h_1^2 + h_2^2)$$

$f(1, 1) = 1 + 1 = 2$。偏導関数を計算すると
- $f_x = 2xy \to 2$、$f_y = x^2 + 3y^2 \to 4$
- $f_{xx} = 2y \to 2$、$f_{xy} = f_{yx} = 2x \to 2$、$f_{yy} = 6y \to 6$

2次の項は $\frac{1}{2}(2h_1^2 + 4h_1 h_2 + 6h_2^2) = h_1^2 + 2h_1 h_2 + 3h_2^2$。念のため直接展開すると $(1 + h_1)^2(1 + h_2) + (1 + h_2)^3 = 2 + 2h_1 + 4h_2 + h_1^2 + 2h_1 h_2 + 3h_2^2 + (h_1^2 h_2 + h_2^3)$ となり、3次の剰余項 $h_1^2 h_2 + h_2^3$ を除いて完全に一致する。
:::
:::

:::exercise{id="q7"} 問7（ヤコビ行列の積とヤコビアン）
$F(s, t) = (s e^t,\, s - t)$、$G(u, v) = (u^2 + v,\, uv)$ のとき、点 $(s, t) = (1, 0)$ における $J_F(1, 0)$、$J_G(F(1, 0))$、合成写像のヤコビ行列 $J_{G \circ F}(1, 0)$、およびヤコビアン $\det J_{G \circ F}(1, 0)$ を求めよ。

:::solution
**答え**：
$$J_F(1, 0) = \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}, \quad J_G(1, 1) = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}, \quad J_{G \circ F}(1, 0) = \begin{pmatrix} 3 & 1 \\ 2 & 0 \end{pmatrix}, \quad \det J_{G \circ F}(1, 0) = -2$$

まず $F(1, 0) = (1 \cdot e^0, 1 - 0) = (1, 1)$。各ヤコビ行列は
$$J_F(s, t) = \begin{pmatrix} e^t & s e^t \\ 1 & -1 \end{pmatrix} \implies J_F(1, 0) = \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$$
$$J_G(u, v) = \begin{pmatrix} 2u & 1 \\ v & u \end{pmatrix} \implies J_G(1, 1) = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$$
一般の連鎖律より
$$J_{G \circ F}(1, 0) = J_G(1, 1)\,J_F(1, 0) = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix} = \begin{pmatrix} 3 & 1 \\ 2 & 0 \end{pmatrix}$$
行列式は $\det J_{G \circ F}(1, 0) = 3 \cdot 0 - 1 \cdot 2 = -2$ であり、$\det J_G(1, 1) \cdot \det J_F(1, 0) = 1 \times (-2) = -2$ と一致する。
:::
:::

## 10. 関連する知識ノード

- 前提：[偏微分と全微分](node:total_differential)（第07回） — 全微分の定義と列ベクトル規約のヤコビ行列。
- 前提：[テイラー展開とマクローリン展開](text:calc_03_taylor)（第03回） — 1変数の2次テイラーの定理を $g(t) = f(a + th)$ に適用した。
- 前提：[平均値の定理とロピタルの定理](node:mean_value_theorem)（第02回） — シュワルツの定理の2重差分の証明で使用。
- 前提：[行列と線形写像・逆行列](node:linear_algebra_matrix) / [固有値・対角化とスペクトル定理（二次形式）](node:eigen_quadratic_form) — ヤコビ行列の積と、対称なヘッセ行列が定める二次形式の定値性。線型代数の教材：[行列と線形写像](text:la_03_matrix_linear_map)（合成と行列の積）・[対称行列のスペクトル定理と二次形式](text:la_12_spectral_quadratic_form)（二次形式の定値性）。
- この回：[連鎖律・高次偏微分・多変数テイラー](node:chain_rule_taylor)
- 次の回：[極値・陰関数定理・ラグランジュ未定乗数法](node:extrema_lagrange)（第09回） — 停留点 $\nabla f(a) = 0$ でヘッセ行列 $H(a)$ の正定値・負定値・不定を使って極小・極大・鞍点を判定する。
- 発展：[変数変換とヤコビアン](node:change_of_variables)（第11回） — 座標変換の連鎖律とヤコビ行列式 $\det J$ を重積分の変数変換へ応用する。

:::note 第08回のまとめ
[▶ 後編 5:28 から見る](video:calculus_08_3@5:28)

- **連鎖律**：外側が全微分可能なら曲線版 $\frac{d}{dt}f(\gamma(t)) = \nabla f \cdot \gamma'(t)$ も変数変換も、ヤコビ行列の積 $J_{G \circ F}(a) = J_G(F(a))\,J_F(a)$ に統一される（偏微分可能だけでは $\frac{xy}{x^2+y^2}$ で反例あり）。
- **高次偏微分と順序交換**：$f_{xy} = (f_x)_y = \frac{\partial^2 f}{\partial y\partial x}$（先に $x$、次に $y$）。混合2階偏導関数が近傍で存在し連続なら一致（シュワルツの定理）、連続性が欠けるとペアノの反例で $-1 \neq +1$。
- **多変数テイラーとヘッセ行列**：$g(t) = f(a+th)$ への帰着で $f(a+h) = f(a) + \nabla f(a)\cdot h + \frac{1}{2} h^\top H(a) h + o(|h|^2)$。対称なヘッセ行列 $H(a)$ の2次形式が第09回の極値判定へ直結する。
:::
