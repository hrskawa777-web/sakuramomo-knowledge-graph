長方形上の[重積分](node:multiple_integral)は[フビニの定理](text:calc_10_multiple_integral)によって1変数の累次積分に帰着できましたが、円板・楕円・球・円柱のように曲がった領域や、$x^2 + y^2$ を含む被積分関数をそのまま直交座標 $(x, y)$ や $(x, y, z)$ で積分しようとすると、積分範囲に平方根が現れたり、原始関数が初等関数で表せなかったりします。

本回では、領域と被積分関数の形に合わせて座標を付け替える**重積分の変数変換公式**と、微小領域の面積・体積の拡大率を与える**ヤコビアン** $|\det J|$ を学びます。その威力として、[第05回（広義積分とガンマ・ベータ関数）](text:calc_05_improper_integral)で証明を保留していた3つの約束——**ガウス積分** $\int_{-\infty}^\infty e^{-x^2}\,dx = \sqrt{\pi}$、$\Gamma\!\left(\frac{1}{2}\right) = \sqrt{\pi}$、および**ベータ・ガンマ関係式** $B(p, q) = \frac{\Gamma(p)\Gamma(q)}{\Gamma(p+q)}$——をすべて回収し、さらに[第10回（重積分とフビニの定理）](text:calc_10_multiple_integral)の反例と3次元極座標（円柱座標・球座標）、そして展望として $n$ 次元球の体積公式までを一気に貫通させます。

## 1. 学習目的

このテキストを終えると、次のことができるようになります。

1. 1次変換の面積拡大率 $|\det A|$ から出発して、一般の $C^1$ 級変数変換における**ヤコビ行列** $J$ と**ヤコビアン** $|\det J|$ の幾何学的意味を説明できる。
2. 2重積分・3重積分の**変数変換公式**を正確に適用し、絶対値 $|\det J|$ を忘れない理由と、面積 $0$・体積 $0$ の例外集合（原点や半直線・$z$ 軸）を除いてよい理由を説明できる。
3. 2次元極座標（$|\det J| = r$）、楕円座標（$|\det J| = abr$）、円柱座標（$|\det J| = \rho$）、物理規約の球座標（$|\det J| = r^2\sin\theta$）のヤコビアンを自力で導出し、面積・体積・質量・慣性モーメントを計算できる。
4. 円板列と正方形列の挟み込みによって[ガウス積分](node:gaussian_integral) $\int_{-\infty}^\infty e^{-x^2}\,dx = \sqrt{\pi}$ を厳密に証明し、置換により $\Gamma\!\left(\frac{1}{2}\right) = \sqrt{\pi}$ を導ける（[第05回](text:calc_05_improper_integral)の回収）。
5. 変数変換 $x = uv,\ y = u(1-v)$ を用いて $B(p, q) = \frac{\Gamma(p)\Gamma(q)}{\Gamma(p+q)}$ を完全に証明できる（[第05回](text:calc_05_improper_integral)の回収）。
6. 漸化式 $V_n = \frac{2\pi}{n} V_{n-2}$ と一般公式 $V_n = \frac{\pi^{n/2}}{\Gamma(n/2+1)}$ によって $n$ 次元単位球の体積の振る舞い（$n = 5$ で最大、$n \to \infty$ で $0$）を理解できる。

:::note 講義動画との対応
このテキストは全4本（第11a回 前編・後編、第11b回 前編・後編）の講義動画に対応しています。
- **第11a回 前編**（1次変換とヤコビアン・2重積分の変数変換公式・絶対値と面積 $0$ の注意・楕円の面積）：[▶ 11a前編 0:05 から見る](video:calculus_11a_1@0:05)
- **第11a回 後編**（極座標・フビニ反例の回収・ガウス積分の証明・$\Gamma(1/2) = \sqrt{\pi}$・確認問題）：[▶ 11a後編 0:14 から見る](video:calculus_11a_2@0:14)
- **第11b回 前編**（3重積分の変数変換・円柱座標・物理規約の球座標と 3×3 ヤコビアン・球の体積と質量）：[▶ 11b前編 0:16 から見る](video:calculus_11b_1@0:16)
- **第11b回 後編**（$B(p,q) = \Gamma(p)\Gamma(q)/\Gamma(p+q)$ の証明・$n$ 次元球の体積・確認問題・まとめ）：[▶ 11b後編 0:11 から見る](video:calculus_11b_2@0:11)
:::

## 2. 前提知識

本回の内容を理解するために、以下の概念と回を前提とします。

- **1変数の置換積分とリーマン積分**（[リーマン積分](node:riemann_integral)／[第04回](text:calc_04_riemann_integral)）：1変数では $\int_{g(\alpha)}^{g(\beta)} f(x)\,dx = \int_\alpha^\beta f(g(t))\,g'(t)\,dt$ において微分の係数 $g'(t)$ が区間の伸び縮みと向きを同時に表しました。多変数では「向きを外して大きさだけ取る」ため $|\det J|$ を使います。
- **広義積分・ガンマ関数・ベータ関数**（[広義積分と収束判定](node:improper_integral)／[第05回](text:calc_05_improper_integral)）：第05回で定義し、収束と漸化式 $\Gamma(s+1) = s\Gamma(s)$・三角関数表示を示した上で証明を第11回に先送りしていた $\int_{-\infty}^\infty e^{-x^2}\,dx = \sqrt{\pi}$、$\Gamma(1/2) = \sqrt{\pi}$、$B(p, q) = \frac{\Gamma(p)\Gamma(q)}{\Gamma(p+q)}$ を本回ですべて回収します。
- **全微分とヤコビ行列**（[偏微分と全微分](node:total_differential)／[第07回](text:calc_07_total_differential)）：写像 $\varphi(u, v) = (x(u, v), y(u, v))$ の1次近似がヤコビ行列 $J(u, v)$ で与えられること、および極座標ヤコビアンが $r$ になることの約束を本回で面積拡大率として回収します。
- **重積分とフビニの定理**（[重積分とフビニの定理](node:multiple_integral)／[第10回](text:calc_10_multiple_integral)）：座標変換後に長方形（あるいは直方体）領域へ落ちた重積分を累次積分で計算するために用います。また、第10回で扱った $f(x, y) = \frac{x^2 - y^2}{(x^2 + y^2)^2}$ の反例が極座標でなぜ絶対積分発散になるかも回収します。
- **線形代数の基礎**：$2\times 2$・$3\times 3$ 行列の行列式 $\det A$、余因子展開、および $|\det A|$ が平行四辺形・平行六面体の面積・体積の拡大率になること。

## 3. 具体例

一般の公式を述べる前に、4つの具体例を通して「なぜ $|\det J|$ が現れるのか」「座標を変えると何が起きるのか」を手計算で確かめます。

### 3.1 1次変換の面積拡大率 $|\det A|$

2×2 行列 $A = \begin{pmatrix} 2 & 1 \\ 1 & 3 \end{pmatrix}$ による1次変換 $\begin{pmatrix} x \\ y \end{pmatrix} = A \begin{pmatrix} u \\ v \end{pmatrix}$ を考えます（[▶ 11a前編 0:05 から見る](video:calculus_11a_1@0:05)）。

単位正方形 $E = [0, 1] \times [0, 1]$ の4頂点 $(0,0), (1,0), (0,1), (1,1)$ は、それぞれ
$$(0, 0),\quad (2, 1),\quad (1, 3),\quad (3, 4)$$
に移り、2本のベクトル $\mathbf{a}_1 = (2, 1)$ と $\mathbf{a}_2 = (1, 3)$ が張る平行四辺形 $D$ になります。$D$ を囲む最小の長方形 $[0, 3] \times [0, 4]$ の面積は $3 \times 4 = 12$ であり、四隅の余白（直角三角形4個と小長方形2個）の合計面積は、対角にある組ごとに計算すると
$$2 \times \left(\frac{1}{2}\cdot 2 \cdot 1 + \frac{1}{2}\cdot 1 \cdot 3 + 1 \cdot 1\right) = 2 \times \frac{7}{2} = 7$$
となります。したがって平行四辺形 $D$ の面積は $12 - 7 = 5$ です。

一方、行列 $A$ の行列式は
$$\det A = 2 \cdot 3 - 1 \cdot 1 = 5$$
であり、面積 $1$ の正方形がちょうど $|\det A| = 5$ 倍の平行四辺形に引き伸ばされています。1次変換はすべての微小長方形を同じ比率 $|\det A|$ で拡大するため、領域全体の面積も必ず $|\det A|$ 倍になります。

### 3.2 曲がった変換の局所1次近似とヤコビアン

一般の非線形変換 $\varphi(u, v) = (u^2, v)$ を考えます（[▶ 11a前編 2:36 から見る](video:calculus_11a_1@2:36)）。これは $u$ 方向だけ2乗する曲がった変換で、ヤコビ行列とその行列式は
$$J(u, v) = \begin{pmatrix} \frac{\partial x}{\partial u} & \frac{\partial x}{\partial v} \\ \frac{\partial y}{\partial u} & \frac{\partial y}{\partial v} \end{pmatrix} = \begin{pmatrix} 2u & 0 \\ 0 & 1 \end{pmatrix}, \qquad \det J(u, v) = 2u$$
です。拡大率が点 $(u, v)$ ごとに変わる点に注目しましょう。

微小長方形 $E_{\Delta} = [1, 1.1] \times [0, 0.1]$（面積 $\Delta u \Delta v = 0.01$）の像を比べると、次のようになります。

- **正確な像**：$u \in [1, 1.1] \implies x = u^2 \in [1, 1.21]$、$y = v \in [0, 0.1]$ より長方形 $[1, 1.21] \times [0, 0.1]$ となり、真の面積は $0.21 \times 0.1 = 0.021$。
- **左端 $(1, 0)$ での1次近似**：$|\det J(1, 0)| \cdot \Delta u \Delta v = 2 \times 0.01 = 0.020$（誤差 $0.001 = (\Delta u)^2 \Delta v$ は高次微小）。
- **中点 $(1.05, 0.05)$ での1次近似**：$|\det J(1.05, 0.05)| \cdot \Delta u \Delta v = 2.1 \times 0.01 = 0.021$（この例では2次式なので一致）。

このように、微小長方形の上では曲がった変換もヤコビ行列 $J(u, v)$ による1次変換で近似でき、分割を細かくして足し上げる極限で、微小面積要素 $dx\,dy$ が $|\det J(u, v)|\,du\,dv$ に置き換わります。

### 3.3 楕円の面積 $\pi ab$ と極座標での基本計算

変数変換の実践的な威力を2つの例で見ます。

1. **楕円 $D = \left\{(x, y) : \frac{x^2}{a^2} + \frac{y^2}{b^2} \le 1\right\}$（$a, b > 0$）の面積**（[▶ 11a前編 9:47 から見る](video:calculus_11a_1@9:47)）
   楕円座標 $x = a r \cos\theta,\ y = b r \sin\theta$（$0 \le r \le 1,\ 0 \le \theta < 2\pi$）を置くと、$\frac{x^2}{a^2} + \frac{y^2}{b^2} = r^2 \le 1$ となって領域は長方形 $[0, 1] \times [0, 2\pi]$ に変わります。ヤコビアンは
   $$\det J(r, \theta) = \det \begin{pmatrix} a\cos\theta & -a r\sin\theta \\ b\sin\theta & b r\cos\theta \end{pmatrix} = a b r (\cos^2\theta + \sin^2\theta) = a b r \ge 0$$
   なので、面積は
   $$\operatorname{Area}(D) = \int_0^{2\pi}\!\int_0^1 a b r\,dr\,d\theta = 2\pi \cdot a b \cdot \left[\frac{r^2}{2}\right]_0^1 = \pi a b$$
   となります。$a = b$ とすれば円の面積 $\pi a^2$ に一致し、単位円（面積 $\pi$）を対角行列 $\operatorname{diag}(a, b)$（行列式 $ab$）で引き伸ばした図形であるとも解釈できます。

2. **2次元極座標での基本計算**（[▶ 11a後編 0:14 から見る](video:calculus_11a_2@0:14)）
   上の式で $a = b = 1$ とした $x = r\cos\theta,\ y = r\sin\theta$ が極座標であり、$|\det J(r, \theta)| = r$（$r \ge 0$）です。単位円板 $D_1 = \{x^2 + y^2 \le 1\}$ 上で $\sqrt{x^2 + y^2}$ を積分すると、
   $$\iint_{D_1} \sqrt{x^2 + y^2}\,dx\,dy = \int_0^{2\pi}\!\int_0^1 r \cdot r\,dr\,d\theta = 2\pi \left[\frac{r^3}{3}\right]_0^1 = \frac{2\pi}{3}$$
   と1行で求まります。これは底面が単位円板・高さ $1$ の円柱（体積 $\pi$）から、頂点が原点・高さ $1$ の逆さ円錐（体積 $\pi/3$）をくり抜いた立体の体積 $\pi - \frac{\pi}{3} = \frac{2\pi}{3}$ とも完全に一致します。

### 3.4 フビニの反例を極座標で見る（第10回の回収）

[第10回（重積分とフビニの定理）](text:calc_10_multiple_integral)では、単位正方形 $[0, 1]^2$ 上の関数 $f(x, y) = \frac{x^2 - y^2}{(x^2 + y^2)^2}$ について、2通りの累次積分が $\frac{\pi}{4}$ と $-\frac{\pi}{4}$ に食い違うことを見ました。極座標を使えば、なぜ絶対積分の収束条件（トネリの定理）が破れていたのかが一目で見通せます（[▶ 11a後編 1:59 から見る](video:calculus_11a_2@1:59)）。

極座標 $x = r\cos\theta,\ y = r\sin\theta$ を代入すると、倍角公式 $\cos^2\theta - \sin^2\theta = \cos 2\theta$ より
$$f(r\cos\theta, r\sin\theta) = \frac{r^2(\cos^2\theta - \sin^2\theta)}{r^4} = \frac{\cos 2\theta}{r^2}$$
となり、ヤコビアン $r$ を掛けても
$$|f(r\cos\theta, r\sin\theta)| \cdot r = \frac{|\cos 2\theta|}{r}$$
と分母に $1/r$ が残ります。$[0, 1]^2$ に含まれる第1象限の扇形円環 $A_\varepsilon = \{\varepsilon \le r \le 1,\ 0 \le \theta \le \pi/2\}$ 上で積分すると、$\int_0^{\pi/2} |\cos 2\theta|\,d\theta = \int_0^{\pi/4}\cos 2\theta\,d\theta - \int_{\pi/4}^{\pi/2}\cos 2\theta\,d\theta = \frac{1}{2} + \frac{1}{2} = 1$ なので、
$$\iint_{A_\varepsilon} |f(x, y)|\,dx\,dy = \left(\int_0^{\pi/2} |\cos 2\theta|\,d\theta\right)\left(\int_\varepsilon^1 \frac{dr}{r}\right) = 1 \cdot \log\frac{1}{\varepsilon} \xrightarrow{\varepsilon \to 0^+} +\infty$$
となります。原点付近の $\frac{1}{r}$ の発散はヤコビアン $r$ を掛けても打ち消せず、正の部分の体積も負の部分の体積もともに $+\infty$（$\infty - \infty$ 型）になっていたため、積分順序を変えると値が変わってしまったのです。

## 4. 定義・基本概念

ここでヤコビ行列・ヤコビアンおよび2次元・3次元の代表的な座標変換を正式に定義します。

### 4.1 ヤコビ行列とヤコビアン

:::definition ヤコビ行列とヤコビアン（2次元・3次元）
開集合 $E \subset \mathbb{R}^2$ 上で定義された $C^1$ 級写像 $\varphi : (u, v) \mapsto (x(u, v), y(u, v))$ の**ヤコビ行列**（Jacobian matrix）を
$$J_\varphi(u, v) := \begin{pmatrix} \dfrac{\partial x}{\partial u} & \dfrac{\partial x}{\partial v} \\[6pt] \dfrac{\partial y}{\partial u} & \dfrac{\partial y}{\partial v} \end{pmatrix}$$
と定義し、その行列式 $\det J_\varphi(u, v) = \frac{\partial(x, y)}{\partial(u, v)} = x_u y_v - x_v y_u$ を**ヤコビアン**（またはヤコビ行列式、Jacobian determinant）と呼ぶ。

同様に、開集合 $E \subset \mathbb{R}^3$ 上の $C^1$ 級写像 $\varphi : (u, v, w) \mapsto (x, y, z)$ のヤコビ行列とヤコビアンを
$$J_\varphi(u, v, w) := \begin{pmatrix} \dfrac{\partial x}{\partial u} & \dfrac{\partial x}{\partial v} & \dfrac{\partial x}{\partial w} \\[6pt] \dfrac{\partial y}{\partial u} & \dfrac{\partial y}{\partial v} & \dfrac{\partial y}{\partial w} \\[6pt] \dfrac{\partial z}{\partial u} & \dfrac{\partial z}{\partial v} & \dfrac{\partial z}{\partial w} \end{pmatrix}, \qquad \det J_\varphi(u, v, w) = \frac{\partial(x, y, z)}{\partial(u, v, w)}$$
で定める。
:::

:::note 微分形式の記号 $\frac{\partial(x, y)}{\partial(u, v)}$ と絶対値
ヤコビ行列式 $\det J_\varphi$ は正にも負にもなり得ます（符号は変換が向きを保つか反転するかを表す）。重積分の変数変換公式に現れる面積・体積拡大率は**必ず絶対値をつけた** $|\det J_\varphi|$ です。
:::

### 4.2 3次元の円柱座標と球座標（物理規約）

3重積分では、軸対称な立体には**円柱座標**、原点中心の球対称な立体には**球座標**を用います。

:::definition 円柱座標 $(\rho, \varphi, z)$
3次元空間の点 $(x, y, z)$ を、$xy$ 平面の極座標と高さ $z$ で表す変換を**円柱座標**（cylindrical coordinates）と呼ぶ（[▶ 11b前編 0:16 から見る](video:calculus_11b_1@0:16)）。
$$x = \rho \cos\varphi,\qquad y = \rho \sin\varphi,\qquad z = z \qquad (\rho \ge 0,\ 0 \le \varphi < 2\pi,\ z \in \mathbb{R})$$
:::

:::note なぜ $r$ ではなく $\rho$ を使うのか
2次元極座標では半径に $r$ を使いましたが、3次元では**球座標の原点からの距離** $r = \sqrt{x^2 + y^2 + z^2}$ と区別するため、$z$ 軸からの水平距離を $\rho = \sqrt{x^2 + y^2}$、方位角を $\varphi$ と表記します。すると球座標で $\rho = r\sin\theta$ と統一的に書け、混同を防げます。
:::

:::definition 球座標 $(r, \theta, \varphi)$（物理規約）
3次元空間の点 $(x, y, z)$ を、原点からの距離 $r$、$+z$ 軸からの天頂角（極角）$\theta$、$xy$ 平面内の $+x$ 軸からの方位角 $\varphi$ で表す変換を**球座標**（spherical coordinates、物理規約）と呼ぶ（[▶ 11b前編 4:01 から見る](video:calculus_11b_1@4:01)）。
$$x = r \sin\theta \cos\varphi,\qquad y = r \sin\theta \sin\varphi,\qquad z = r \cos\theta$$
パラメータの動く範囲は
$$r \ge 0,\qquad 0 \le \theta \le \pi,\qquad 0 \le \varphi < 2\pi$$
である。
:::

:::warning 球座標の規約の違いと角度の範囲
- **規約の確認**：本講座では物理学・工学・多くの解析学教科書で標準的な「$\theta$ が $+z$ 軸からの天頂角、$\varphi$ が $xy$ 平面の方位角」という**物理規約**を採用します。一部の数学書では $\theta$ と $\varphi$ が逆になっているので、他の文献を読む際は必ず定義式を確認してください。
- **$\theta$ の範囲は $[0, \pi]$**：$\theta = 0$ が北極（$+z$ 軸）、$\theta = \pi/2$ が赤道（$xy$ 平面）、$\theta = \pi$ が南極（$-z$ 軸）です。$\varphi$ がすでに $0$ から $2\pi$ まで1周するため、$\theta$ まで $2\pi$ にすると球を2重に覆ってしまい、体積が2倍になります。
:::

## 5. 定理・公式

本回の中核となる変数変換公式と、代表的な座標変換のヤコビアン、そして第05回から引き継いだ3つの大公式をまとめます。

### 5.1 2重積分・3重積分の変数変換公式

:::theorem 2重積分の変数変換公式
$\mathbb{R}^2$ の領域 $E$ から領域 $D$ への写像 $\varphi : (u, v) \mapsto (x(u, v), y(u, v))$ が次の条件を満たすとする（[▶ 11a前編 4:28 から見る](video:calculus_11a_1@4:28)）。
1. $\varphi$ は $C^1$ 級であり、面積 $0$ の集合を除いた部分で $E$ から $D$ への全単射（1対1対応）である。
2. その範囲でヤコビアンが $\det J_\varphi(u, v) \ne 0$ を満たす。

このとき、$D$ 上で積分可能な関数 $f(x, y)$ に対して次が成り立つ。
$$\iint_D f(x, y)\,dx\,dy = \iint_E f\bigl(x(u, v), y(u, v)\bigr)\,|\det J_\varphi(u, v)|\,du\,dv$$
:::

:::theorem 3重積分の変数変換公式
$\mathbb{R}^3$ の領域 $E$ から領域 $D$ への写像 $\varphi : (u, v, w) \mapsto (x, y, z)$ が $C^1$ 級であり、体積 $0$ の集合を除いて全単射かつ $\det J_\varphi \ne 0$ とする。このとき $D$ 上で積分可能な関数 $f(x, y, z)$ に対して次が成り立つ。
$$\iiint_D f(x, y, z)\,dx\,dy\,dz = \iiint_E f\bigl(x(u, v, w), y(u, v, w), z(u, v, w)\bigr)\,|\det J_\varphi(u, v, w)|\,du\,dv\,dw$$
:::

:::warning よくある2つの落とし穴
1. **絶対値 $|\det J|$ を忘れる**（[▶ 11a前編 6:21 から見る](video:calculus_11a_1@6:21)）：
   たとえば鏡映変換 $x = v,\ y = u$ では $J = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$、$\det J = -1$ です。もし絶対値をつけずに単位正方形 $[0, 1]^2$ の面積を計算すると $-1$ になり、$\iint_{[0,1]^2} (x + 2y)\,dx\,dy = \frac{3}{2}$ も誤って $-\frac{3}{2}$ になってしまいます。1変数の置換積分 $\int_{g(\alpha)}^{g(\beta)} f(x)\,dx = \int_\alpha^\beta f(g(t)) g'(t)\,dt$ では積分区間の「上端と下端の反転」が $g'(t)$ の負号を自動吸収していましたが、2次元以上の領域 $D$ には上端・下端の向きがないため、拡大率として必ず $|\det J|$ を取ります。
2. **極座標の原点 $r = 0$ や半直線 $\theta = 0$ での特異性**（[▶ 11a前編 8:05 から見る](video:calculus_11a_1@8:05)）：
   極座標 $(r, \theta)$ は $r = 0$ で $\det J = r = 0$ となり、すべての $\theta$ が原点 $(0, 0)$ 1点に潰れるため全単射ではありません。また半直線 $\theta = 0$ と $\theta = 2\pi$ も重なります。しかし、線分や1点からなる集合の面積は $0$ です。実際、半直線を幅 $\varepsilon$・長さ $R$ の細い帯で覆っても、その上で $|f| \le M$ なら積分の誤差は高々 $M R \varepsilon \to 0$（$\varepsilon \to 0$）となるため、開集合 $E^\circ = (0, R) \times (0, 2\pi)$ に制限して適用しても積分値は変わりません。3次元の円柱座標（$\rho = 0$ の $z$ 軸と半平面 $\varphi = 0$）や球座標（$\sin\theta = 0$ の $z$ 軸と半平面 $\varphi = 0$）も体積 $0$ の集合なので同様に除いて構いません。
:::

:::note 一般の変数変換定理の厳密な証明について
一般の $C^1$ 級写像に対する変数変換公式の完全な厳密証明には、逆写像定理・1の分割・初等変換への分解（あるいは外微分形式とストークスの定理）といった高度な道具が必要となるため、本テキストでは3.1〜3.2節の「局所1次近似による幾何学的導出」にとどめ、一般定理の厳密証明は省略します。一方、この公式を基盤とした**ガウス積分・$\Gamma(1/2)$・ベータ・ガンマ関係式・球座標ヤコビアン・$n$ 次元球の体積漸化式**は第6節で完全に証明します。
:::

### 5.2 代表的な座標変換のヤコビアン一覧

| 座標変換 | 変換式 | ヤコビアン $\det J$ | 拡大率 $\|\det J\|$（標準範囲） | 体積・面積要素 |
| :--- | :--- | :---: | :---: | :---: |
| 1次変換（2D） | $\mathbf{x} = A\mathbf{u}$ | $\det A$ | $\|\det A\|$ | $\|\det A\|\,du\,dv$ |
| 2次元極座標 | $x = r\cos\theta,\ y = r\sin\theta$ | $r$ | $r$（$r \ge 0$） | $r\,dr\,d\theta$ |
| 楕円座標 | $x = ar\cos\theta,\ y = br\sin\theta$ | $abr$ | $abr$（$a,b>0,\ r \ge 0$） | $abr\,dr\,d\theta$ |
| 円柱座標 | $x = \rho\cos\varphi,\ y = \rho\sin\varphi,\ z = z$ | $\rho$ | $\rho$（$\rho \ge 0$） | $\rho\,d\rho\,d\varphi\,dz$ |
| 球座標（物理規約） | $x = r\sin\theta\cos\varphi,\ y = r\sin\theta\sin\varphi,\ z = r\cos\theta$ | $r^2\sin\theta$ | $r^2\sin\theta$（$r \ge 0,\ 0\le\theta\le\pi$） | $r^2\sin\theta\,dr\,d\theta\,d\varphi$ |

### 5.3 第05回の約束を回収する3つの大定理と $n$ 次元球の体積

:::theorem ガウス積分と $\Gamma(1/2)$（第05回の回収）
次の等式が成り立つ。
$$\int_{-\infty}^\infty e^{-x^2}\,dx = \sqrt{\pi}, \qquad \int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}, \qquad \Gamma\!\left(\frac{1}{2}\right) = \int_0^\infty x^{-1/2} e^{-x}\,dx = \sqrt{\pi}$$
:::

:::theorem ベータ関数とガンマ関数の関係式（第05回の回収）
任意の $p > 0,\ q > 0$ に対して次が成り立つ。
$$B(p, q) = \int_0^1 x^{p-1}(1 - x)^{q-1}\,dx = \frac{\Gamma(p)\,\Gamma(q)}{\Gamma(p + q)}$$
:::

:::theorem $n$ 次元球の体積公式と漸化式
$\mathbb{R}^n$ における半径 $a > 0$ の $n$ 次元球 $B_n(a) = \{x_1^2 + \cdots + x_n^2 \le a^2\}$ の体積は、単位球の体積 $V_n := \operatorname{Vol}(B_n(1))$ を用いて $\operatorname{Vol}(B_n(a)) = V_n a^n$ と表され、次を満たす。
$$V_n = \frac{2\pi}{n}\,V_{n-2}\quad (n \ge 3), \qquad V_n = \frac{\pi^{n/2}}{\Gamma\!\left(\frac{n}{2} + 1\right)}\quad (n \ge 1)$$
特に偶数次元 $n = 2k$ では $V_{2k} = \frac{\pi^k}{k!}$ となり、すべての $n$ について $\lim_{n \to \infty} V_n = 0$ が成り立つ。
:::

## 6. 導出・証明

ここからは、本回で扱う主要結果——ガウス積分、$\Gamma(1/2) = \sqrt{\pi}$、円柱座標・球座標のヤコビアン、ベータ・ガンマ関係式、および $n$ 次元球の漸化式——をすべて厳密に導出・証明します。

### 6.1 ガウス積分 $\int_{-\infty}^\infty e^{-x^2}\,dx = \sqrt{\pi}$ の完全証明（第05回・第10回の回収）

[第05回](text:calc_05_improper_integral)では $I := \int_{-\infty}^\infty e^{-x^2}\,dx$ の収束までを示し、値の導出を第11回に保留しました。また、[第10回](text:calc_10_multiple_integral)では「2乗して2重積分にする」という戦略を予告しました。ここでは極座標と領域の挟み込みによって完全な証明を与えます。

:::proof ガウス積分の値 $\sqrt{\pi}$
**ステップ 1（円板 $D_a$ 上の2重積分）**（[▶ 11a後編 3:29 から見る](video:calculus_11a_2@3:29)）

半径 $a > 0$ の円板 $D_a = \{x^2 + y^2 \le a^2\}$ 上で $e^{-(x^2+y^2)}$ を極座標変換 $x = r\cos\theta,\ y = r\sin\theta$（$|\det J| = r$）により計算する。$s = r^2$ と置換すれば $ds = 2r\,dr$ すなわち $r\,dr = \frac{1}{2}\,ds$ となるから、
$$\iint_{D_a} e^{-(x^2 + y^2)}\,dx\,dy = \int_0^{2\pi}\!\int_0^a e^{-r^2} r\,dr\,d\theta = 2\pi \int_0^{a^2} e^{-s}\,\frac{ds}{2} = \pi \left[-e^{-s}\right]_0^{a^2} = \pi\left(1 - e^{-a^2}\right)$$
である。したがって $a \to \infty$ で $\iint_{D_a} e^{-(x^2+y^2)}\,dx\,dy \to \pi$ に収束する。

**ステップ 2（正方形列 $Q_a$ と円板列の挟み込み）**（[▶ 11a後編 5:30 から見る](video:calculus_11a_2@5:30)）

被積分関数 $e^{-(x^2+y^2)}$ は至る所**正**であるため、領域の包含関係がそのまま積分の大小関係になる。正方形 $Q_a := [-a, a] \times [-a, a]$ は、内接する半径 $a$ の円板 $D_a$ を含み、外接する半径 $\sqrt{2}\,a$ の円板 $D_{\sqrt{2}\,a}$ に含まれる：
$$D_a \subset Q_a \subset D_{\sqrt{2}\,a}$$
正方形 $Q_a$ 上の2重積分はフビニの定理により1変数積分の2乗に分離する：
$$\iint_{Q_a} e^{-(x^2 + y^2)}\,dx\,dy = \left(\int_{-a}^a e^{-x^2}\,dx\right)\left(\int_{-a}^a e^{-y^2}\,dy\right) = \left(\int_{-a}^a e^{-x^2}\,dx\right)^2$$
よって、任意の $a > 0$ に対して次の挟み込み不等式が成り立つ：
$$\pi\left(1 - e^{-a^2}\right) \le \left(\int_{-a}^a e^{-x^2}\,dx\right)^2 \le \pi\left(1 - e^{-2a^2}\right)$$

**ステップ 3（極限と平方根）**

$a \to \infty$ のとき $e^{-a^2} \to 0$ かつ $e^{-2a^2} \to 0$ なので、左辺も右辺も $\pi$ に収束する。挟み撃ちの原理より
$$I^2 = \lim_{a \to \infty} \left(\int_{-a}^a e^{-x^2}\,dx\right)^2 = \pi$$
を得る。被積分関数 $e^{-x^2} > 0$ より $I > 0$ だから、$I = \sqrt{\pi}$ が示された。また $e^{-x^2}$ は偶関数なので $\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}$ である。
:::

:::note 数値による検算（$a = 2$ での挟み込み）
$a = 2$ を代入すると、
$$\pi(1 - e^{-4}) \approx 3.084 \;\le\; \left(\int_{-2}^2 e^{-x^2}\,dx\right)^2 \approx (1.764)^2 \approx 3.112 \;\le\; \pi(1 - e^{-8}) \approx 3.141$$
となり、わずか $a = 2$ の段階で $\pi \approx 3.142$ に極めて近い幅の中に挟み込まれていることが確認できます。
:::

### 6.2 $\Gamma\!\left(\frac{1}{2}\right) = \sqrt{\pi}$ の導出（第05回の回収）

:::proof $\Gamma(1/2) = \sqrt{\pi}$
[第05回](text:calc_05_improper_integral)で定義したガンマ関数に $s = \frac{1}{2}$ を代入すると、
$$\Gamma\!\left(\frac{1}{2}\right) = \int_0^\infty x^{-1/2} e^{-x}\,dx$$
となる（[▶ 11a後編 7:52 から見る](video:calculus_11a_2@7:52)）。$x = t^2$（$t \ge 0$）と置換すると $dx = 2t\,dt$ であり、積分範囲は $x : 0 \to \infty$ に対して $t : 0 \to \infty$ に対応する。ここで $x^{-1/2}\,dx = \frac{1}{t}\cdot 2t\,dt = 2\,dt$ と $t = 0$ の特異性 $1/t$ がきれいに約分されるため、
$$\Gamma\!\left(\frac{1}{2}\right) = \int_0^\infty 2 e^{-t^2}\,dt = 2 \cdot \frac{\sqrt{\pi}}{2} = \sqrt{\pi}$$
が得られる。
:::

さらに第05回で証明済みの漸化式 $\Gamma(s + 1) = s\,\Gamma(s)$ を組み合わせれば、半整数のガンマ関数の値も次々に確定します：
$$\Gamma\!\left(\frac{3}{2}\right) = \frac{1}{2}\Gamma\!\left(\frac{1}{2}\right) = \frac{\sqrt{\pi}}{2}, \qquad \Gamma\!\left(\frac{5}{2}\right) = \frac{3}{2}\Gamma\!\left(\frac{3}{2}\right) = \frac{3\sqrt{\pi}}{4}, \qquad \Gamma\!\left(\frac{7}{2}\right) = \frac{5}{2}\Gamma\!\left(\frac{5}{2}\right) = \frac{15\sqrt{\pi}}{8}$$

### 6.3 円柱座標と球座標（物理規約）のヤコビアン導出

:::proof 円柱座標のヤコビアン $\det J = \rho$
$x = \rho\cos\varphi,\ y = \rho\sin\varphi,\ z = z$ の3×3ヤコビ行列はブロック対角行列になる：
$$J(\rho, \varphi, z) = \begin{pmatrix} \cos\varphi & -\rho\sin\varphi & 0 \\ \sin\varphi & \rho\cos\varphi & 0 \\ 0 & 0 & 1 \end{pmatrix}$$
第3行で余因子展開すると、左上の2×2極座標行列式に帰着して
$$\det J(\rho, \varphi, z) = 1 \cdot \det\begin{pmatrix} \cos\varphi & -\rho\sin\varphi \\ \sin\varphi & \rho\cos\varphi \end{pmatrix} = \rho(\cos^2\varphi + \sin^2\varphi) = \rho \ge 0$$
を得る。
:::

:::proof 球座標（物理規約）のヤコビアン $\det J = r^2\sin\theta$
$x = r\sin\theta\cos\varphi,\ y = r\sin\theta\sin\varphi,\ z = r\cos\theta$ を $(r, \theta, \varphi)$ で偏微分すると、ヤコビ行列は（[▶ 11b前編 5:58 から見る](video:calculus_11b_1@5:58)）
$$J(r, \theta, \varphi) = \begin{pmatrix} \sin\theta\cos\varphi & r\cos\theta\cos\varphi & -r\sin\theta\sin\varphi \\ \sin\theta\sin\varphi & r\cos\theta\sin\varphi & r\sin\theta\cos\varphi \\ \cos\theta & -r\sin\theta & 0 \end{pmatrix}$$
となる。第3行に $0$ が含まれているので、第3行に沿って余因子展開を行うと、符号は $(+,\ -,\ +)$ より
$$\det J = \cos\theta \det\begin{pmatrix} r\cos\theta\cos\varphi & -r\sin\theta\sin\varphi \\ r\cos\theta\sin\varphi & r\sin\theta\cos\varphi \end{pmatrix} - (-r\sin\theta) \det\begin{pmatrix} \sin\theta\cos\varphi & -r\sin\theta\sin\varphi \\ \sin\theta\sin\varphi & r\sin\theta\cos\varphi \end{pmatrix}$$
2つの2×2行列式をそれぞれ計算する。
- 第1項の2×2行列式：
  $$r^2 \cos\theta\sin\theta\cos^2\varphi - (-r^2\cos\theta\sin\theta\sin^2\varphi) = r^2\cos\theta\sin\theta(\cos^2\varphi + \sin^2\varphi) = r^2\cos\theta\sin\theta$$
- 第2項の2×2行列式：
  $$r\sin^2\theta\cos^2\varphi - (-r\sin^2\theta\sin^2\varphi) = r\sin^2\theta(\cos^2\varphi + \sin^2\varphi) = r\sin^2\theta$$

よって両者を足し合わせると、
$$\det J = \cos\theta \cdot (r^2\cos\theta\sin\theta) + r\sin\theta \cdot (r\sin^2\theta) = r^2\sin\theta(\cos^2\theta + \sin^2\theta) = r^2\sin\theta$$
を得る。$r \ge 0$ かつ $0 \le \theta \le \pi$ では $\sin\theta \ge 0$ なので、$|\det J| = r^2\sin\theta$ である。
:::

:::note 球座標の微小体積要素 $r^2\sin\theta\,dr\,d\theta\,d\varphi$ の幾何学的意味
点 $(r, \theta, \varphi)$ の周囲で3方向に微小変化させた直方体もどきの3辺の長さは、
1. 動径方向（$r$ を $dr$ 増やす）：長さ $dr$
2. 経線方向（半径 $r$ の円弧上で $\theta$ を $d\theta$ 増やす）：長さ $r\,d\theta$
3. 緯線方向（$z$ 軸から距離 $\rho = r\sin\theta$ の水平円上で $\varphi$ を $d\varphi$ 増やす）：長さ $r\sin\theta\,d\varphi$

3辺は互いに直交するため、その積 $dr \cdot (r\,d\theta) \cdot (r\sin\theta\,d\varphi) = r^2\sin\theta\,dr\,d\theta\,d\varphi$ がそのままヤコビアンを与えます。特に北極・南極付近（$\theta \approx 0, \pi$）では緯線円が縮むため $\sin\theta$ が掛かります。
:::

### 6.4 ベータ・ガンマ関係式 $B(p, q) = \frac{\Gamma(p)\Gamma(q)}{\Gamma(p+q)}$ の完全証明（第05回の回収）

[第05回](text:calc_05_improper_integral)で残っていた最後の大きな約束を、2重積分の変数変換によって証明します（[▶ 11b後編 0:11 から見る](video:calculus_11b_2@0:11)、[▶ 11b後編 1:32 から見る](video:calculus_11b_2@1:32)）。

:::proof $B(p, q) = \frac{\Gamma(p)\Gamma(q)}{\Gamma(p + q)}$
$p > 0,\ q > 0$ とする。2つのガンマ関数の積を、積分変数を $x, y$ として書く：
$$\Gamma(p)\,\Gamma(q) = \left(\int_0^\infty x^{p-1} e^{-x}\,dx\right)\left(\int_0^\infty y^{q-1} e^{-y}\,dy\right) = \iint_{(0,\infty)^2} x^{p-1} y^{q-1} e^{-(x+y)}\,dx\,dy$$
ここで被積分関数 $x^{p-1} y^{q-1} e^{-(x+y)}$ は $(0, \infty)^2$ 上で常に正であり、すでに収束する1変数積分の積として有限値に収束しているため、非負関数の広義2重積分として領域の近似列の取り方によらない（厳密には有界な矩形 $E_{\varepsilon, R, \delta} = [\varepsilon, R] \times [\delta, 1 - \delta]$ 上で変数変換を適用し、単調収束的に $\varepsilon \to 0^+,\ R \to \infty,\ \delta \to 0^+$ の極限をとる）。

指数部の $x + y$ を1文字にまとめるため、開領域 $E = (0, \infty) \times (0, 1)$ から第1象限 $D = (0, \infty)^2$ への変数変換
$$x = u v, \qquad y = u(1 - v) \qquad (u > 0,\ 0 < v < 1)$$
を導入する。逆変換は $u = x + y > 0,\ v = \frac{x}{x + y} \in (0, 1)$ で与えられるため、$\varphi : E \to D$ は $C^1$ 級の全単射である。ヤコビアンは
$$\det J(u, v) = \det\begin{pmatrix} \frac{\partial x}{\partial u} & \frac{\partial x}{\partial v} \\ \frac{\partial y}{\partial u} & \frac{\partial y}{\partial v} \end{pmatrix} = \det\begin{pmatrix} v & u \\ 1 - v & -u \end{pmatrix} = -uv - u(1 - v) = -u$$
となるから、絶対値を取って $|\det J(u, v)| = u$ である（ここで絶対値を忘れると符号が反転してしまう！）。

これを2重積分に代入すると、$x + y = u$ かつ $u$ の指数は $(p - 1) + (q - 1) + 1 = p + q - 1$ となるため、
$$\begin{aligned}
\Gamma(p)\,\Gamma(q)
&= \iint_{(0,\infty) \times (0,1)} (uv)^{p-1} \bigl(u(1 - v)\bigr)^{q-1} e^{-u} \cdot u\,du\,dv \\
&= \iint_{(0,\infty) \times (0,1)} u^{p+q-1} e^{-u} \cdot v^{p-1}(1 - v)^{q-1}\,du\,dv \\
&= \left(\int_0^\infty u^{p+q-1} e^{-u}\,du\right)\left(\int_0^1 v^{p-1}(1 - v)^{q-1}\,dv\right) \\
&= \Gamma(p + q)\,B(p, q)
\end{aligned}$$
が得られる。$p + q > 0$ より $\Gamma(p + q) > 0$ なので両辺を $\Gamma(p + q)$ で割れば、
$$B(p, q) = \frac{\Gamma(p)\,\Gamma(q)}{\Gamma(p + q)}$$
が完全に証明された。
:::

**検算（$B(2, 3)$）**：
- 公式から：$B(2, 3) = \frac{\Gamma(2)\Gamma(3)}{\Gamma(5)} = \frac{1!\cdot 2!}{4!} = \frac{2}{24} = \frac{1}{12}$。
- 定義積分から：$\int_0^1 x(1 - x)^2\,dx = \int_0^1 (x - 2x^2 + x^3)\,dx = \frac{1}{2} - \frac{2}{3} + \frac{1}{4} = \frac{6 - 8 + 3}{12} = \frac{1}{12}$。両者は完全に一致します。

### 6.5 展望：$n$ 次元球の体積漸化式 $V_n = \frac{2\pi}{n} V_{n-2}$ の導出

極座標変換とガンマ関数を組み合わせると、3次元を超えた $n$ 次元単位球 $B_n(1) = \{x_1^2 + \cdots + x_n^2 \le 1\}$ の体積 $V_n$ まで一気に導けます（[▶ 11b後編 3:30 から見る](video:calculus_11b_2@3:30)）。

:::proof 漸化式 $V_n = \frac{2\pi}{n} V_{n-2}$ と一般公式 $V_n = \frac{\pi^{n/2}}{\Gamma(n/2+1)}$
$n \ge 3$ とする。$n$ 個の変数のうち最後の2変数 $(x_{n-1}, x_n)$ に2次元極座標 $x_{n-1} = r\cos\theta,\ x_n = r\sin\theta$（$0 \le r \le 1,\ 0 \le \theta < 2\pi$）を適用する。残りの $n - 2$ 変数 $(x_1, \dots, x_{n-2})$ が動く範囲は
$$x_1^2 + \cdots + x_{n-2}^2 \le 1 - r^2$$
すなわち半径 $\sqrt{1 - r^2}$ の $(n - 2)$ 次元球 $B_{n-2}\!\left(\sqrt{1 - r^2}\right)$ であり、その体積は相似比の $(n - 2)$ 乗より $V_{n-2} (1 - r^2)^{(n-2)/2}$ である。よってフビニの定理より、
$$V_n = \int_0^{2\pi}\!\int_0^1 V_{n-2}\,(1 - r^2)^{(n-2)/2}\,r\,dr\,d\theta = 2\pi V_{n-2} \int_0^1 (1 - r^2)^{(n-2)/2}\,r\,dr$$
ここで $s = 1 - r^2$ と置換すると $ds = -2r\,dr$、範囲は $r : 0 \to 1$ に対して $s : 1 \to 0$ となるので、
$$V_n = \pi V_{n-2} \int_0^1 s^{(n-2)/2}\,ds = \pi V_{n-2} \left[\frac{s^{n/2}}{n/2}\right]_0^1 = \frac{2\pi}{n}\,V_{n-2}$$
が成り立つ。

次に、$V_n = \frac{\pi^{n/2}}{\Gamma(n/2 + 1)}$ を数学的帰納法（2段飛び）で示す。
- $n = 1$：区間 $[-1, 1]$ の長さ $V_1 = 2$。右辺は $\frac{\pi^{1/2}}{\Gamma(3/2)} = \frac{\sqrt{\pi}}{\sqrt{\pi}/2} = 2$ で一致。
- $n = 2$：単位円板の面積 $V_2 = \pi$。右辺は $\frac{\pi^1}{\Gamma(2)} = \frac{\pi}{1!} = \pi$ で一致。
- 帰納段階：$n - 2$ で公式が成り立つと仮定すると、漸化式と $\Gamma(s + 1) = s\Gamma(s)$ より
  $$V_n = \frac{2\pi}{n}\,\frac{\pi^{(n-2)/2}}{\Gamma\!\left(\frac{n-2}{2} + 1\right)} = \frac{\pi^{n/2}}{\frac{n}{2}\,\Gamma\!\left(\frac{n}{2}\right)} = \frac{\pi^{n/2}}{\Gamma\!\left(\frac{n}{2} + 1\right)}$$
  となり、すべての $n \ge 1$ で公式が成立する。
:::

## 7. 図解・グラフ

ここまでの主要な概念——1次変換と局所ヤコビアン、ガウス積分の挟み込み、物理規約の球座標、そして $n$ 次元単位球の体積推移——を4枚の図で視覚的に整理します。

:::figure{src="figures/linear_and_jacobian.svg" alt="1次変換による単位正方形の平行四辺形への像と、非線形変換における局所1次近似の比較図"}
**図1** 左：1次変換 $A = \begin{pmatrix} 2 & 1 \\ 1 & 3 \end{pmatrix}$ は面積 $1$ の単位正方形を、外接長方形 $12$ から余白 $7$ を引いた面積 $|\det A| = 5$ の平行四辺形へ写す。右：曲がった変換 $\varphi(u, v) = (u^2, v)$ でも、微小長方形 $[1, 1.1] \times [0, 0.1]$ の像 $[1, 1.21] \times [0, 0.1]$（真の面積 $0.021$）はヤコビアン $|\det J| = 2u$ による局所1次近似（左端 $0.020$、中点 $0.021$）で高精度に捉えられる。
:::

:::figure{src="figures/gaussian_sandwich.svg" alt="ガウス積分の証明における円板と正方形の包含関係と、上界・下界の収束グラフ"}
**図2** 左：ガウス積分の証明で用いる包含関係 $D_a \subset Q_a \subset D_{\sqrt{2}a}$（$Q_a = [-a, a]^2$）。右：$a$ を大きくすると下界 $\pi(1 - e^{-a^2})$ と上界 $\pi(1 - e^{-2a^2})$ がともに急速に $\pi$ へ収束し、$a = 2$ ですでに $3.084 \le I(2)^2 \approx 3.112 \le 3.141$ の狭い区間に挟み込まれる。
:::

:::figure{src="figures/spherical_coords.svg" alt="物理規約の球座標における角度と微小体積要素、および球の密度と平均密度の図"}
**図3** 左：物理規約の球座標 $(r, \theta, \varphi)$。$+z$ 軸からの天頂角 $\theta \in [0, \pi]$ により水平半径は $\rho = r\sin\theta$ となり、互いに直交する3辺 $dr,\ r\,d\theta,\ r\sin\theta\,d\varphi$ の積が微小体積要素 $r^2\sin\theta\,dr\,d\theta\,d\varphi$ を生む。右：球の動径重み $r^2$ のため、体積の大半は外殻に偏り、密度 $r$ の球の平均密度は $\frac{a}{2}$ ではなく $\frac{3}{4}a$ になる。
:::

:::figure{src="figures/nball_volume.svg" alt="n次元単位球の体積 V_n の次元 n による変化グラフ（n=5で最大、高次元で0に収束）"}
**図4** $n$ 次元単位球の体積 $V_n = \frac{\pi^{n/2}}{\Gamma(n/2+1)}$（$n = 1, \dots, 14$）。漸化式 $V_n = \frac{2\pi}{n} V_{n-2}$ において、$n \le 6$ では倍率 $\frac{2\pi}{n} > 1$（$2\pi \approx 6.283$）だが、$n \ge 7$ で $\frac{2\pi}{n} < 1$ に転じるため、体積は **$n = 5$ で最大値 $V_5 = \frac{8\pi^2}{15} \approx 5.264$** を取り、その後急速に $0$ へ収束する。
:::

## 8. 応用例

ここでは3次元座標変換の代表的な計算例と、$n$ 次元球の体積の数値的な挙動、そして座標変換選択のガイドおよび Python による検算コードをまとめます。

### 8.1 円柱座標と球座標の3重積分計算

1. **円柱座標の例：円柱と円錐の間の立体**（[▶ 11b前編 2:36 から見る](video:calculus_11b_1@2:36)）
   領域 $D = \{(x, y, z) : x^2 + y^2 \le 1,\ 0 \le z \le \sqrt{x^2 + y^2}\}$ の体積を求めます。円柱座標 $x = \rho\cos\varphi,\ y = \rho\sin\varphi,\ z = z$（$|\det J| = \rho$）では領域が $0 \le \rho \le 1,\ 0 \le \varphi < 2\pi,\ 0 \le z \le \rho$ となるので、
   $$\operatorname{Vol}(D) = \int_0^{2\pi}\!\int_0^1\!\int_0^\rho \rho\,dz\,d\rho\,d\varphi = 2\pi \int_0^1 \rho^2\,d\rho = \frac{2\pi}{3}$$
   となり、3.3節で2重積分として求めた値と完全に一致します。

2. **球座標の例①：半径 $a$ の球の体積**（[▶ 11b前編 8:09 から見る](video:calculus_11b_1@8:09)）
   球 $B_a = \{x^2 + y^2 + z^2 \le a^2\}$ は球座標で直方体 $[0, a] \times [0, \pi] \times [0, 2\pi]$ に写ります。3変数が完全に分離するため、
   $$\operatorname{Vol}(B_a) = \int_0^{2\pi}\!d\varphi \int_0^\pi \sin\theta\,d\theta \int_0^a r^2\,dr = 2\pi \cdot \bigl[-\cos\theta\bigr]_0^\pi \cdot \frac{a^3}{3} = 2\pi \cdot 2 \cdot \frac{a^3}{3} = \frac{4}{3}\pi a^3$$
   となります（角度部分の積 $2 \times 2\pi = 4\pi$ は全球の**立体角**であり、$a = 1$ では $\frac{4\pi}{3} \approx 4.189$）。

3. **球座標の例②：中心からの距離に比例する密度の球の質量**（[▶ 11b前編 9:20 から見る](video:calculus_11b_1@9:20)）
   球 $B_a$ の密度が $\delta(x, y, z) = \sqrt{x^2 + y^2 + z^2} = r$ であるとき、総質量 $M$ は
   $$M = \iiint_{B_a} r\,dx\,dy\,dz = \int_0^{2\pi}\!d\varphi \int_0^\pi \sin\theta\,d\theta \int_0^a r \cdot r^2\,dr = 4\pi \cdot \frac{a^4}{4} = \pi a^4$$
   です。このとき**平均密度**は
   $$\frac{M}{\operatorname{Vol}(B_a)} = \frac{\pi a^4}{\frac{4}{3}\pi a^3} = \frac{3}{4}a$$
   となります。密度は中心で $0$、表面で $a$ ですが、平均は真ん中の $\frac{a}{2}$ より大きい $\frac{3}{4}a$ になります。これは微小体積要素の $r^2$（球殻の面積が $4\pi r^2$ で外側にいくほど体積が2乗で増えること）による現象です（8.2節で見るように、次元が上がるほどこの「外側に体積が集まる」傾向は強くなります）。

### 8.2 $n$ 次元単位球の体積 $V_1$〜$V_6$ と高次元での消失

6.5節の公式 $V_n = \frac{\pi^{n/2}}{\Gamma(n/2+1)}$ と漸化式 $V_n = \frac{2\pi}{n} V_{n-2}$ を $n = 1$ から $6$ まで具体的に計算すると次の表になります（[▶ 11b後編 5:27 から見る](video:calculus_11b_2@5:27)）。

| 次元 $n$ | 厳密値 $V_n$ | 小数近似 | 漸化式での確認 |
| :---: | :---: | :---: | :--- |
| $1$ | $2$ | $2.000$ | 初期値（区間 $[-1, 1]$） |
| $2$ | $\pi$ | $3.142$ | 初期値（単位円板） |
| $3$ | $\dfrac{4}{3}\pi$ | $4.189$ | $\dfrac{2\pi}{3} V_1 = \dfrac{4\pi}{3}$ |
| $4$ | $\dfrac{\pi^2}{2}$ | $4.935$ | $\dfrac{2\pi}{4} V_2 = \dfrac{\pi^2}{2}$ |
| **$5$（最大）** | **$\dfrac{8\pi^2}{15}$** | **$5.264$** | $\dfrac{2\pi}{5} V_3 = \dfrac{8\pi^2}{15}$（$\Gamma(7/2) = \frac{15\sqrt{\pi}}{8}$ からも一致） |
| $6$ | $\dfrac{\pi^3}{6}$ | $5.168$ | $\dfrac{2\pi}{6} V_4 = \dfrac{\pi^3}{6}$（$n = 6$ で減少に転じる） |

$2\pi \approx 6.283$ なので、$n \ge 7$ では毎回1未満の比率 $\frac{2\pi}{n}$ が掛かり続け、体積は $0$ へ収束します（$V_{10} = \frac{\pi^5}{120} \approx 2.550$、$V_{20} = \frac{\pi^{10}}{10!} \approx 0.026$）。一方、単位球を囲む立方体 $[-1, 1]^n$ の体積は $2^n$ で爆発的に増えるため、高次元空間では球の体積は外接立方体の体積に比べてほとんど $0$ になり、体積のほとんどが立方体の「角」や球の「表面付近の薄い殻」に集中します（機械学習・高次元統計における「次元の呪い」の幾何学的背景です）。

### 8.3 座標変換を選ぶときの指針

| 問題の特徴（領域や被積分関数） | 選ぶべき変数変換 | ヤコビアン $\|\det J\|$ |
| :--- | :--- | :---: |
| 平行四辺形・菱形・$ax + by$ が目立つ | 1次変換 $u = ax + by,\ v = cx + dy$ | $\left|\det\frac{\partial(x,y)}{\partial(u,v)}\right|$ |
| 円板・円環・扇形・$x^2 + y^2$ を含む | 2次元極座標 $x = r\cos\theta,\ y = r\sin\theta$ | $r$ |
| 楕円 $\frac{x^2}{a^2} + \frac{y^2}{b^2} \le 1$ | 楕円座標 $x = ar\cos\theta,\ y = br\sin\theta$ | $abr$ |
| 円柱・放物面 $z = x^2 + y^2$・円錐（$z$ 軸対称） | 円柱座標 $(\rho, \varphi, z)$ | $\rho$ |
| 球・球殻・半球・$x^2 + y^2 + z^2$ を含む | 球座標 $(r, \theta, \varphi)$（物理規約） | $r^2\sin\theta$ |
| $x + y$ と比 $\frac{x}{x+y}$ に分離したい（$(0,\infty)^2$） | $x = uv,\ y = u(1-v)$ | $u$ |

### 8.4 Python（SymPy）によるヤコビアン・重積分・$n$ 次元球の検算

次のコードを実行すると、極座標・球座標のヤコビアン、ガウス積分、ベータ・ガンマ関係式、および $n$ 次元単位球の体積 $V_1$〜$V_6$ を記号計算で確かめられます。

:::code{lang="python" title="ヤコビアン・ガウス積分・ベータ関係式・n次元球体積の記号検算"}
```python
import sympy as sp

r, theta, phi = sp.symbols("r theta phi", positive=True)
a = sp.symbols("a", positive=True)

# 1. 球座標（物理規約）の 3x3 ヤコビアン
X_sph = sp.Matrix([
    r * sp.sin(theta) * sp.cos(phi),
    r * sp.sin(theta) * sp.sin(phi),
    r * sp.cos(theta),
])
J_sph = sp.trigsimp(X_sph.jacobian([r, theta, phi]).det())
print("球座標のヤコビアン det J =", J_sph)

# 2. ガウス積分と Γ(1/2)
x = sp.Symbol("x", real=True)
I_gauss = sp.integrate(sp.exp(-x**2), (x, -sp.oo, sp.oo))
print("ガウス積分 I =", I_gauss, " / Γ(1/2) =", sp.gamma(sp.Rational(1, 2)))

# 3. ベータ・ガンマ関係式の検算 B(2, 3) = Γ(2)Γ(3)/Γ(5)
B23 = sp.integrate(x * (1 - x)**2, (x, 0, 1))
G_ratio = sp.gamma(2) * sp.gamma(3) / sp.gamma(5)
print("B(2, 3) =", B23, " / Γ(2)Γ(3)/Γ(5) =", G_ratio)

# 4. n 次元単位球の体積 V_1 〜 V_6
for n in range(1, 7):
    Vn = sp.simplify(sp.pi**(sp.Rational(n, 2)) / sp.gamma(sp.Rational(n, 2) + 1))
    print(f"V_{n} = {Vn} ≈ {float(Vn):.3f}")
```
:::

## 9. 演習問題と解答

講義動画の確認問題6問（問1〜問6：[▶ 11a後編 9:12 から見る](video:calculus_11a_2@9:12)、[▶ 11b後編 7:25 から見る](video:calculus_11b_2@7:25)）に加えて、ガウス積分の応用・半球の重心・ベータ関数の計算を扱うオリジナル問題2問（問7・問8）を収録しています。まずは解答を開かずに手を動かしてみてください。

:::exercise{id="q1"} 問1（講義11a 確認問題1：1次変換と絶対値 $|\det J|$）
領域 $D = \{(x, y) : |x| + |y| \le 1\}$ に対して、変数変換 $u = x + y,\ v = x - y$ を用いて2重積分
$$\iint_D (x + y)^2\,dx\,dy$$
の値を求めよ。

:::solution
**1. 逆変換とヤコビアン**

$u = x + y,\ v = x - y$ を $x, y$ について解くと、
$$x = \frac{u + v}{2}, \qquad y = \frac{u - v}{2}$$
となる。ヤコビ行列とその行列式は
$$J(u, v) = \begin{pmatrix} 1/2 & 1/2 \\ 1/2 & -1/2 \end{pmatrix}, \qquad \det J(u, v) = -\frac{1}{4} - \frac{1}{4} = -\frac{1}{2}$$
したがって拡大率は $|\det J(u, v)| = \frac{1}{2}$ である（負号を落とし忘れないこと）。

**2. 領域 $D$ の像 $E$**

$|x| + |y| \le 1$ は $-1 \le x + y \le 1$ かつ $-1 \le x - y \le 1$ と同値である（4本の境界線 $x + y = \pm 1,\ x - y = \pm 1$ で囲まれた正方形）。よって $(u, v)$ の領域は $E = [-1, 1] \times [-1, 1]$ になる。

**3. 積分の計算**

$$(x + y)^2 = u^2 \quad\text{なので、}$$
$$\iint_D (x + y)^2\,dx\,dy = \int_{-1}^1\!\int_{-1}^1 u^2 \cdot \frac{1}{2}\,du\,dv = \frac{1}{2} \cdot 2 \cdot \left[\frac{u^3}{3}\right]_{-1}^1 = \frac{2}{3} \approx 0.667$$
:::
:::

:::exercise{id="q2"} 問2（講義11a 確認問題2：円環上の極座標積分）
円環領域 $D = \{(x, y) : 1 \le x^2 + y^2 \le 4\}$ に対して、2重積分
$$\iint_D \frac{1}{x^2 + y^2}\,dx\,dy$$
の値を求めよ。

:::solution
極座標 $x = r\cos\theta,\ y = r\sin\theta$（$|\det J| = r$）を用いる。$1 \le x^2 + y^2 = r^2 \le 4$ より半径の範囲は $1 \le r \le 2$（$4$ ではなく $\sqrt{4} = 2$ であることに注意）、角度の範囲は $0 \le \theta < 2\pi$ である。

被積分関数は $\frac{1}{x^2 + y^2} = \frac{1}{r^2}$ なので、ヤコビアン $r$ を掛けると $\frac{1}{r^2} \cdot r = \frac{1}{r}$ となる。よって
$$\iint_D \frac{1}{x^2 + y^2}\,dx\,dy = \int_0^{2\pi}\!\int_1^2 \frac{1}{r}\,dr\,d\theta = 2\pi \bigl[\log r\bigr]_1^2 = 2\pi \log 2 \approx 4.355$$
（ここで $\log$ は自然対数 $\ln$ を表す。）
:::
:::

:::exercise{id="q3"} 問3（講義11a 確認問題3：楕円領域上の2重積分）
楕円領域 $D = \left\{(x, y) : \frac{x^2}{4} + \frac{y^2}{9} \le 1\right\}$ に対して、2重積分
$$\iint_D x^2\,dx\,dy$$
の値を求めよ（[▶ 11a後編 11:36 から見る](video:calculus_11a_2@11:36)）。

:::solution
$a = 2,\ b = 3$ の楕円座標 $x = 2r\cos\theta,\ y = 3r\sin\theta$（$0 \le r \le 1,\ 0 \le \theta < 2\pi$）を置く。ヤコビアンは $|\det J(r, \theta)| = a b r = 6r$ である。

$x^2 = 4r^2\cos^2\theta$ を代入すると、
$$\begin{aligned}
\iint_D x^2\,dx\,dy
&= \int_0^{2\pi}\!\int_0^1 (4r^2\cos^2\theta) \cdot 6r\,dr\,d\theta \\
&= 24 \left(\int_0^{2\pi} \cos^2\theta\,d\theta\right)\left(\int_0^1 r^3\,dr\right)
\end{aligned}$$
ここで $\cos^2\theta = \frac{1 + \cos 2\theta}{2}$ より $\int_0^{2\pi} \cos^2\theta\,d\theta = \pi$、また $\int_0^1 r^3\,dr = \frac{1}{4}$ であるから、
$$\iint_D x^2\,dx\,dy = 24 \cdot \pi \cdot \frac{1}{4} = 6\pi \approx 18.850$$
**検算**：楕円 $D$ の面積は $\pi \cdot 2 \cdot 3 = 6\pi$ であり、単位円板上の $u^2$ の平均値 $\frac{1}{4}$ に $2^2 = 4$ を掛けた $x^2$ の平均値は $1$ なので、$(\text{面積 } 6\pi) \times (\text{平均値 } 1) = 6\pi$ と一致する。
:::
:::

:::exercise{id="q4"} 問4（講義11b 確認問題1：球の慣性モーメント）
半径 $a > 0$ の球 $B_a = \{x^2 + y^2 + z^2 \le a^2\}$ に対して、$z$ 軸周りの慣性モーメントに相当する3重積分
$$I_z = \iiint_{B_a} (x^2 + y^2)\,dx\,dy\,dz$$
を物理規約の球座標で求め、一様密度 $1$ の球の質量 $M = \frac{4}{3}\pi a^3$ を用いて $M a^2$ で表せ。

:::solution
物理規約の球座標 $x = r\sin\theta\cos\varphi,\ y = r\sin\theta\sin\varphi,\ z = r\cos\theta$（$|\det J| = r^2\sin\theta$）では、
$$x^2 + y^2 = r^2\sin^2\theta$$
となる。したがって積分は3変数に完全に分離し、
$$I_z = \left(\int_0^{2\pi} d\varphi\right)\left(\int_0^\pi \sin^3\theta\,d\theta\right)\left(\int_0^a r^4\,dr\right)$$
ここで $\sin^3\theta = (1 - \cos^2\theta)\sin\theta$ に対し $t = \cos\theta$（$dt = -\sin\theta\,d\theta$）と置換すると、
$$\int_0^\pi \sin^3\theta\,d\theta = \int_{-1}^1 (1 - t^2)\,dt = \left[t - \frac{t^3}{3}\right]_{-1}^1 = \frac{4}{3}$$
よって
$$I_z = 2\pi \cdot \frac{4}{3} \cdot \frac{a^5}{5} = \frac{8}{15}\pi a^5$$
質量 $M = \frac{4}{3}\pi a^3$ と比べると、$\frac{8}{15}\pi a^5 = \frac{2}{5} \left(\frac{4}{3}\pi a^3\right) a^2 = \frac{2}{5} M a^2$ となり、力学でよく知られる一様球の慣性モーメント公式に一致する。

**対称性による別解（検算）**：$B_a$ の対称性より $\iiint x^2\,dV = \iiint y^2\,dV = \iiint z^2\,dV$ なので、
$$I_z = \frac{2}{3}\iiint_{B_a} (x^2 + y^2 + z^2)\,dV = \frac{2}{3} \cdot 4\pi \int_0^a r^4\,dr = \frac{8}{15}\pi a^5$$
となり完全に一致する。
:::
:::

:::exercise{id="q5"} 問5（講義11b 確認問題2：放物面と平面で囲まれた立体の体積）
放物面 $z = x^2 + y^2$ と平面 $z = 4$ で囲まれた立体 $D = \{(x, y, z) : x^2 + y^2 \le z \le 4\}$ の体積を、円柱座標を用いて求めよ（[▶ 11b後編 9:41 から見る](video:calculus_11b_2@9:41)）。

:::solution
円柱座標 $x = \rho\cos\varphi,\ y = \rho\sin\varphi,\ z = z$（$|\det J| = \rho$）を用いる。放物面と平面の交線は $\rho^2 = 4 \implies \rho = 2$ なので、立体 $D$ は
$$0 \le \rho \le 2,\qquad 0 \le \varphi < 2\pi,\qquad \rho^2 \le z \le 4$$
と表される。よって体積は
$$\begin{aligned}
\operatorname{Vol}(D)
&= \int_0^{2\pi}\!\int_0^2\!\int_{\rho^2}^4 \rho\,dz\,d\rho\,d\varphi \\
&= 2\pi \int_0^2 \rho (4 - \rho^2)\,d\rho \\
&= 2\pi \left[2\rho^2 - \frac{\rho^4}{4}\right]_0^2 = 2\pi(8 - 4) = 8\pi \approx 25.133
\end{aligned}$$
**水平断面による検算**：高さ $z \in [0, 4]$ での水平断面は半径 $\sqrt{z}$ の円板（面積 $\pi z$）なので、$\int_0^4 \pi z\,dz = \pi \left[\frac{z^2}{2}\right]_0^4 = 8\pi$ と一致する。
:::
:::

:::exercise{id="q6"} 問6（講義11b 確認問題3：4次元単位球の体積 $V_4$）
4次元単位球 $B_4(1) = \{x_1^2 + x_2^2 + x_3^2 + x_4^2 \le 1\}$ の体積 $V_4$ を、(a) 一般公式 $V_n = \frac{\pi^{n/2}}{\Gamma(n/2+1)}$ と (b) 漸化式 $V_n = \frac{2\pi}{n} V_{n-2}$ の2通りの方法で求め、一致することを確かめよ。

:::solution
**(a) 一般公式による計算**

$n = 4$ を代入すると $\frac{n}{2} = 2$、$\Gamma(2 + 1) = \Gamma(3) = 2! = 2$ なので、
$$V_4 = \frac{\pi^2}{\Gamma(3)} = \frac{\pi^2}{2} \approx 4.935$$

**(b) 漸化式による計算**

$V_2 = \pi$（単位円板の面積）と漸化式 $V_n = \frac{2\pi}{n} V_{n-2}$ に $n = 4$ を代入すると、
$$V_4 = \frac{2\pi}{4} V_2 = \frac{\pi}{2} \cdot \pi = \frac{\pi^2}{2} \approx 4.935$$
両者は完全に一致する。なお、$V_4 \approx 4.935 > V_3 = \frac{4\pi}{3} \approx 4.189$ であり、4次元では3次元よりさらに単位球の体積が増えている。
:::
:::

:::exercise{id="q7"} 問7（オリジナル問題1：ガウス積分の変形と標準正規分布・2次モーメント）
第6節で証明した $\int_{-\infty}^\infty e^{-x^2}\,dx = \sqrt{\pi}$ および $\Gamma(1/2) = \sqrt{\pi}$ を用いて、次の2つを示せ。
1. 任意の $a > 0$ に対して $\displaystyle\int_{-\infty}^\infty e^{-a x^2}\,dx = \sqrt{\frac{\pi}{a}}$ が成り立つことを示し、標準正規分布の確率密度関数 $p(x) = \frac{1}{\sqrt{2\pi}} e^{-x^2/2}$ の全積分が $1$ であることを導け。
2. $\displaystyle\int_{-\infty}^\infty x^2 e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2} \approx 0.886$ を求めよ。

:::solution
**(1) スケール変換と標準正規分布の正規化**

$t = \sqrt{a}\,x$（$a > 0$）と置換すると $dx = \frac{dt}{\sqrt{a}}$ であり、区間 $(-\infty, \infty)$ はそのまま $(-\infty, \infty)$ に写るから、
$$\int_{-\infty}^\infty e^{-a x^2}\,dx = \frac{1}{\sqrt{a}} \int_{-\infty}^\infty e^{-t^2}\,dt = \sqrt{\frac{\pi}{a}}$$
ここに $a = \frac{1}{2}$ を代入すると $\int_{-\infty}^\infty e^{-x^2/2}\,dx = \sqrt{2\pi}$ となるため、
$$\int_{-\infty}^\infty \frac{1}{\sqrt{2\pi}} e^{-x^2/2}\,dx = \frac{1}{\sqrt{2\pi}} \cdot \sqrt{2\pi} = 1$$
が得られる。

**(2) $\int_{-\infty}^\infty x^2 e^{-x^2}\,dx$ の計算**

被積分関数は偶関数なので、$x = \sqrt{t}$（$t \ge 0$、すなわち $t = x^2,\ dx = \frac{1}{2} t^{-1/2}\,dt$）と置換すると、
$$\int_{-\infty}^\infty x^2 e^{-x^2}\,dx = 2 \int_0^\infty x^2 e^{-x^2}\,dx = 2 \int_0^\infty t e^{-t} \cdot \frac{1}{2} t^{-1/2}\,dt = \int_0^\infty t^{1/2} e^{-t}\,dt = \Gamma\!\left(\frac{3}{2}\right)$$
漸化式 $\Gamma(3/2) = \frac{1}{2}\Gamma(1/2) = \frac{\sqrt{\pi}}{2}$ より、値は $\frac{\sqrt{\pi}}{2} \approx 0.886$ である。

（別解：部分積分で $u = x,\ v' = x e^{-x^2}$ とすれば $\left[-\frac{x}{2} e^{-x^2}\right]_{-\infty}^\infty + \frac{1}{2}\int_{-\infty}^\infty e^{-x^2}\,dx = 0 + \frac{\sqrt{\pi}}{2}$ と直接求まる。）
:::
:::

:::exercise{id="q8"} 問8（オリジナル問題2：上半球の重心とベータ・ガンマ関係式の応用）
次の2つを求めよ。
1. 半径 $a > 0$ の一様な上半球 $B_a^+ = \{(x, y, z) : x^2 + y^2 + z^2 \le a^2,\ z \ge 0\}$ の重心の $z$ 座標 $\bar{z} = \frac{1}{\operatorname{Vol}(B_a^+)}\iiint_{B_a^+} z\,dx\,dy\,dz$ を物理規約の球座標で求めよ。
2. $B(p, q) = \frac{\Gamma(p)\Gamma(q)}{\Gamma(p + q)}$ と $\Gamma(1/2) = \sqrt{\pi}$、および[第05回](text:calc_05_improper_integral)の三角関数表示 $B(p, q) = 2\int_0^{\pi/2}\sin^{2p-1}\theta\cos^{2q-1}\theta\,d\theta$ を用いて、$B\!\left(\frac{3}{2}, \frac{5}{2}\right)$ と $\displaystyle\int_0^{\pi/2}\sin^2\theta\cos^4\theta\,d\theta$ の値を求めよ。

:::solution
**(1) 上半球 $B_a^+$ の重心 $\bar{z}$**

$z \ge 0$ は物理規約の球座標で $0 \le \theta \le \frac{\pi}{2}$ に対応する（$0 \le r \le a,\ 0 \le \varphi < 2\pi$）。上半球の体積は球の半分で $\operatorname{Vol}(B_a^+) = \frac{2}{3}\pi a^3$ である。

分子の3重積分は $z = r\cos\theta$ と $|\det J| = r^2\sin\theta$ を掛けて
$$\iiint_{B_a^+} z\,dx\,dy\,dz = \left(\int_0^{2\pi} d\varphi\right)\left(\int_0^{\pi/2} \sin\theta\cos\theta\,d\theta\right)\left(\int_0^a r^3\,dr\right)$$
ここで $\int_0^{\pi/2}\sin\theta\cos\theta\,d\theta = \left[\frac{\sin^2\theta}{2}\right]_0^{\pi/2} = \frac{1}{2}$、$\int_0^a r^3\,dr = \frac{a^4}{4}$ なので、
$$\iiint_{B_a^+} z\,dx\,dy\,dz = 2\pi \cdot \frac{1}{2} \cdot \frac{a^4}{4} = \frac{\pi a^4}{4}$$
したがって重心の $z$ 座標は
$$\bar{z} = \frac{\pi a^4 / 4}{2\pi a^3 / 3} = \frac{3}{8} a = 0.375\,a$$
である（底面側に半径の $3/8$ だけ寄った位置）。

**(2) $B(3/2, 5/2)$ と $\int_0^{\pi/2}\sin^2\theta\cos^4\theta\,d\theta$**

6.2節で得た $\Gamma(3/2) = \frac{\sqrt{\pi}}{2}$、$\Gamma(5/2) = \frac{3\sqrt{\pi}}{4}$、および $\Gamma(3/2 + 5/2) = \Gamma(4) = 3! = 6$ をベータ・ガンマ関係式に代入すると、
$$B\!\left(\frac{3}{2}, \frac{5}{2}\right) = \frac{\Gamma(3/2)\,\Gamma(5/2)}{\Gamma(4)} = \frac{\frac{\sqrt{\pi}}{2}\cdot\frac{3\sqrt{\pi}}{4}}{6} = \frac{3\pi / 8}{6} = \frac{\pi}{16} \approx 0.196$$
三角関数表示 $B(p, q) = 2\int_0^{\pi/2}\sin^{2p-1}\theta\cos^{2q-1}\theta\,d\theta$ において $2p - 1 = 2 \implies p = \frac{3}{2}$、$2q - 1 = 4 \implies q = \frac{5}{2}$ なので、
$$\int_0^{\pi/2} \sin^2\theta\cos^4\theta\,d\theta = \frac{1}{2}\,B\!\left(\frac{3}{2}, \frac{5}{2}\right) = \frac{\pi}{32} \approx 0.098$$
:::
:::

## 10. 関連する知識ノード

本回の内容は、大学微分積分の中盤（第05回・第07回・第10回）の伏線を回収し、最終回（第12回）や確率統計・物理学の応用へとつながっています（[▶ 11b後編 11:34 から見る](video:calculus_11b_2@11:34)）。

- **本回の中心ノード**：[重積分の変数変換](node:change_of_variables) / [ガウス積分](node:gaussian_integral) / [ガンマ関数とベータ関数](node:gamma_beta)
- **本回で約束を回収したノード・テキスト**：
  - [広義積分と収束判定](node:improper_integral)（[第05回 学習テキスト](text:calc_05_improper_integral)） — 第05回で保留していた**ガウス積分の値 $\sqrt{\pi}$**、**$\Gamma(1/2) = \sqrt{\pi}$**、**$B(p, q) = \frac{\Gamma(p)\Gamma(q)}{\Gamma(p+q)}$** を本回ですべて証明した。
  - [偏微分と全微分](node:total_differential)（[第07回 学習テキスト](text:calc_07_total_differential)） — ヤコビ行列の1次近似が面積拡大率 $|\det J|$（特に極座標では $r$）を与えることを回収した。
  - [重積分とフビニの定理](node:multiple_integral)（[第10回 学習テキスト](text:calc_10_multiple_integral)） — 累次積分による計算基盤に加え、反例 $\frac{x^2 - y^2}{(x^2 + y^2)^2}$ の絶対積分発散を極座標で解明した。
- **線型代数の教材**：[行列式](text:la_09_determinant) — 行列式を符号付き体積の拡大率として特徴づけ、積公式・余因子展開を証明する（極座標・球座標のヤコビアンも検算）。
- **前提となるノード**：[リーマン積分](node:riemann_integral)（[第04回 学習テキスト](text:calc_04_riemann_integral)）、[合成関数の微分と多変数テイラー展開](node:chain_rule_taylor)、[極値問題とラグランジュの未定乗数法](node:extrema_lagrange)
- **次につながるノード**：[パラメータ付き積分](node:parametric_integral)（第12回：第05回で残った最後の約束であるディリクレ積分 $\int_0^\infty \frac{\sin x}{x}\,dx = \frac{\pi}{2}$ を回収）、[常微分方程式の入門](node:ode_intro)

:::note 第11回のまとめ
- **変数変換公式の核心**：1次変換の面積拡大率 $|\det A|$ を局所1次近似で一般化したものが $|\det J|$ であり、$dx\,dy \mapsto |\det J|\,du\,dv$（3次元では $|\det J|\,du\,dv\,dw$）と変換される。向きを外す**絶対値 $|\cdot|$** が不可欠で、面積 $0$・体積 $0$ の例外集合は除いてよい。
- **3大座標変換のヤコビアン**：2次元極座標は $r$（楕円は $abr$）、円柱座標は $\rho$、物理規約の球座標は $r^2\sin\theta$。
- **第05回の3大約束を完全回収**：極座標と円板・正方形の挟み込みで $\int_{-\infty}^\infty e^{-x^2}\,dx = \sqrt{\pi}$ と $\Gamma(1/2) = \sqrt{\pi}$ を証明し、変換 $x = uv,\ y = u(1-v)$（$|\det J| = u$）で $B(p, q) = \frac{\Gamma(p)\Gamma(q)}{\Gamma(p+q)}$ を証明した。
- **高次元への展望**：極座標とガンマ関数から $V_n = \frac{2\pi}{n}V_{n-2} = \frac{\pi^{n/2}}{\Gamma(n/2+1)}$ が導かれ、単位球の体積は $n = 5$ で最大 $V_5 = \frac{8\pi^2}{15}$ を取ったのち $n \to \infty$ で $0$ に収束する。
:::
