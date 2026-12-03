高校までの定積分や[リーマン積分](node:riemann_integral)は、「有界な閉区間 $[a, b]$ 上の有界な関数」を対象にしていました。しかし、正規分布のように実数全体 $(-\infty, \infty)$ にわたる面積を求めたい場面や、$1/\sqrt{x}$ のように区間の端点で値が無限大に発散する関数を積分したい場面は、数学でも物理・統計でも頻繁に現れます。こうした積分を通常の定積分の極限として厳密に定義するのが**広義積分**であり、そこから階乗を実数へ広げる**ガンマ関数**や三角関数積分を統一する**ベータ関数**が生まれます。

このテキストは講義動画（第05回 前編・中編・後編）の内容を、動画を見なくても読めるように組み直したものです。各節の「▶」から、動画の対応する場面へ移動できます。

## 1. 学習目的

この章を終えたとき、次のことができるようになるのが目標です。

1. 無限区間型・非有界端点型の**広義積分**を通常の定積分の極限として定義でき、両端が広義なときの分割ルールと**コーシーの主値**との違いを説明できる。
2. 基準となる $p$-積分（$x^{-p}$）の収束条件（$0$ 側は $p < 1$、$\infty$ 側は $p > 1$、$p = 1$ は両側発散）を示し、非負関数に対する**比較判定法**を証明・適用できる。
3. **絶対収束**と**条件収束**の違いを述べ、「絶対収束 $\Rightarrow$ 収束」の証明と、$\int_1^\infty \frac{\sin x}{x}\,dx$ が条件収束することの証明ができる。
4. **ガウス積分** $\int_{-\infty}^\infty e^{-x^2}\,dx = \sqrt{\pi}$ と**ディリクレ積分** $\int_0^\infty \frac{\sin x}{x}\,dx = \frac{\pi}{2}$ の収束を証明でき、値の導出がどの回で回収されるかを把握している。
5. **ガンマ関数** $\Gamma(s)$ の収束範囲（$s > 0$）・漸化式 $\Gamma(s+1) = s\Gamma(s)$・$\Gamma(n+1) = n!$・$\Gamma(1/2) = \sqrt{\pi}$ を導ける。
6. **ベータ関数** $B(p, q)$ とガンマ関数の関係および三角関数表示を用いて、$\int_0^1 x^a(1-x)^b\,dx$ や $\int_0^{\pi/2} \sin^m\theta\cos^n\theta\,d\theta$ の値を計算できる。

:::note 講義動画との対応
- 前編（広義積分の定義・$p$-積分・比較判定法）：[▶ 前編 0:47 から見る](video:calculus_05_1@0:47)
- 中編（絶対収束と条件収束・ガウス積分・ディリクレ積分）：[▶ 中編 0:17 から見る](video:calculus_05_2@0:17)
- 後編（ガンマ関数・ベータ関数・確認問題）：[▶ 後編 0:14 から見る](video:calculus_05_3@0:14)
:::

## 2. 前提知識

次の内容を使います。あやふやなところがあれば、先にリンク先の知識ノードを確認してください。

- **実数の連続性**（[実数の連続性](node:real_number_completeness)）：比較判定法の証明で「単調増加かつ上に有界な関数は上限 $S = \sup F(R)$ に収束する」ことを使います。
- **リーマン積分と微積分の基本定理**（[リーマン積分と微分積分学の基本定理](node:riemann_integral)）：有界閉区間 $[a, R]$ や $[\varepsilon, b]$ 上での通常の定積分が、広義積分の土台になります。
- **置換積分・部分積分**（[置換積分・部分積分・有理関数の積分](node:integration_techniques)）：$\sin x / x$ の収束証明、ガンマ関数の漸化式 $\Gamma(s+1)=s\Gamma(s)$、ベータ関数の三角関数表示で繰り返し使います。特に部分積分

$$\int_a^b u(x) v'(x)\,dx = \Bigl[u(x) v(x)\Bigr]_a^b - \int_a^b u'(x) v(x)\,dx$$

  は頻出です。
- **指数・対数の増大度評価**（[テイラー展開とマクローリン展開](text:calc_03_taylor)）：任意の自然数 $k$ に対して $e^{t} > \frac{t^k}{k!}$（$t > 0$）から $x^{s-1}e^{-x/2} \to 0$（$x \to \infty$）が従い、また $\log x < x - 1$（$x > 1$）を対数の比較で使います。

## 3. 具体例：無限に続く面積と端点で発散する面積

いきなり定義と判定法に入る前に、「無限」が絡むのに面積が有限になる現象と、紙一重で発散する現象を具体例で見ておきましょう。

まず、横幅が無限に続く関数 $y = e^{-x}$ の $x \ge 1$ での面積を考えます。右端をいったん $R > 1$ で止めて積分すると

$$\int_1^R e^{-x}\,dx = \Bigl[-e^{-x}\Bigr]_1^R = e^{-1} - e^{-R}$$

となります。$R \to \infty$ で $e^{-R} \to 0$ なので、横幅は無限なのに面積は有限値 $\dfrac{1}{e} \approx 0.368$ に収束します。

次に、区間は有限 $[0, 1]$ だが左端 $x \to +0$ で高さが無限大へ跳ね上がる2つの関数を比べます。左端を $\varepsilon > 0$ で止めて計算すると、

$$\int_\varepsilon^1 \frac{dx}{\sqrt{x}} = \Bigl[2\sqrt{x}\Bigr]_\varepsilon^1 = 2 - 2\sqrt{\varepsilon} \xrightarrow{\varepsilon \to +0} 2, \qquad \int_\varepsilon^1 \frac{dx}{x} = \Bigl[\log x\Bigr]_\varepsilon^1 = -\log\varepsilon \xrightarrow{\varepsilon \to +0} +\infty$$

となり、$1/\sqrt{x}$ は高さが無限大でも面積は有限値 $2$ に収まる一方、$1/x$ は発散します。

ここで次の2つの疑問が自然に湧きます。

1. $e^{-x^2}$ や $\dfrac{1}{x^3 + 1}$ のように**原始関数を初等関数で書けない（あるいは計算が重い）とき**、収束するか発散するかをどうやって判定するのか。
2. $\dfrac{\sin x}{x}$ のように**正負の符号が交互に変わる関数**では、打ち消し合いによって収束することがあるのか。

1つ目には**比較判定法**（第5節・第6節）が、2つ目には**絶対収束・条件収束**の理論が答えます。

## 4. 定義・基本概念

### 4.1 広義積分と両端の分割

[▶ 前編 0:47 から見る](video:calculus_05_1@0:47)

:::definition 広義積分（無限区間型・非有界端点型）
1. **無限区間型**：関数 $f$ が任意の $R > a$ に対して閉区間 $[a, R]$ 上で積分可能であるとき、
   $$\int_a^\infty f(x)\,dx := \lim_{R \to \infty} \int_a^R f(x)\,dx$$
   と定める。同様に、任意の $L < b$ に対して $[L, b]$ 上で積分可能なとき
   $$\int_{-\infty}^b f(x)\,dx := \lim_{L \to -\infty} \int_L^b f(x)\,dx$$
   と定める。
2. **非有界端点型**：関数 $f$ が $x \to a + 0$ で非有界であり、任意の $\varepsilon \in (0, b - a)$ に対して閉区間 $[a + \varepsilon, b]$ 上で積分可能であるとき、
   $$\int_a^b f(x)\,dx := \lim_{\varepsilon \to +0} \int_{a+\varepsilon}^b f(x)\,dx$$
   と定める。右端点 $b$ で非有界なときは $\lim_{\varepsilon \to +0} \int_a^{b-\varepsilon} f(x)\,dx$ と定める。

いずれの場合も、右辺の極限が有限の実数値として存在するとき広義積分は**収束**（converge）するといい、極限が存在しないとき（$\pm\infty$ になる場合や振動する場合を含む）**発散**（diverge）するという。
:::

収束する広義積分どうしでは通常の定積分と同様に線形性が成り立ち、$\int (\alpha f + \beta g) = \alpha \int f + \beta \int g$ が使えます。

一方、**両端がともに広義**である場合（$(-\infty, \infty)$ 全体、$0$ 側が非有界かつ $\infty$ 側が無限区間となる $\int_0^\infty$、両端が非有界な $\int_0^1$、あるいは区間内部の点 $c \in (a, b)$ で非有界な場合）には、必ず中間点で分割して定義します（[▶ 前編 1:32 から見る](video:calculus_05_1@1:32)）。

:::definition 両端が広義な積分の定義
関数 $f$ が任意の有限閉区間上で積分可能であるとき、任意の中間点 $c \in \mathbb{R}$ で分割して
$$\int_{-\infty}^\infty f(x)\,dx := \int_{-\infty}^c f(x)\,dx + \int_c^\infty f(x)\,dx$$
と定める。この広義積分が**収束**するとは、右辺の2つの広義積分が**それぞれ独立にどちらも収束する**ことをいう。片方でも発散すれば、全体も発散する。

$0$ 側・$\infty$ 側がともに広義な $\int_0^\infty f(x)\,dx$ も同様に中間点 $c > 0$（たとえば $c = 1$）で $\int_0^c + \int_c^\infty$ と分け、両方が独立に収束するときに限り収束とする。分割点 $c$ の選び方を変えても、収束の可否と収束値は変わらない。
:::

:::warning 対称極限（コーシーの主値）と広義積分の違い
$\int_{-\infty}^\infty x\,dx$ を考えます。両端を同じ速さで広げた極限だけを見ると
$$\lim_{R \to \infty} \int_{-R}^R x\,dx = \lim_{R \to \infty} 0 = 0$$
となります。しかし左右の広げ方を変えて $[-R, 2R]$ にすると、
$$\int_{-R}^{2R} x\,dx = \left[\frac{x^2}{2}\right]_{-R}^{2R} = \frac{4R^2 - R^2}{2} = \frac{3}{2}R^2 \xrightarrow{R \to \infty} +\infty$$
となり、極限のとり方次第で値が定まりません。定義どおり $c = 0$ で分けると $\int_0^\infty x\,dx = \lim_{R \to \infty} \frac{R^2}{2} = +\infty$ と発散するため、$\int_{-\infty}^\infty x\,dx$ は**発散**です。

対称極限 $\lim_{R \to \infty}\int_{-R}^R f(x)\,dx$ は**コーシーの主値**（Cauchy principal value）と呼ばれ、通常の広義積分の収束とは別概念です。広義積分が収束すれば主値も一致しますが、逆は成り立ちません。
:::

### 4.2 絶対収束と条件収束

[▶ 中編 0:17 から見る](video:calculus_05_2@0:17)

符号が変化する関数を扱うため、絶対値をつけた積分の収束性で収束の「強さ」を分類します。

:::definition 絶対収束と条件収束
広義積分 $\int_a^\infty f(x)\,dx$ について、
- 絶対値をつけた $\int_a^\infty |f(x)|\,dx$ が収束するとき、$\int_a^\infty f(x)\,dx$ は**絶対収束**（absolutely convergent）するという。
- $\int_a^\infty f(x)\,dx$ 自体は収束するが、$\int_a^\infty |f(x)|\,dx$ は発散するとき、**条件収束**（conditionally convergent）するという。

非有界端点型でも同様に定義する。
:::

これによって広義積分の振る舞いは次の3つに分類されます（[▶ 中編 6:12 から見る](video:calculus_05_2@6:12)）。

| 分類 | 定義 | 代表例 | 特徴 |
| :--- | :--- | :--- | :--- |
| **絶対収束** | $\int |f| < \infty$ | $\displaystyle\int_1^\infty \frac{\sin x}{x^2}\,dx$ | 絶対値の面積自体が有限。自動的に元の積分も収束 |
| **条件収束** | $\int f$ は収束、$\int |f| = \infty$ | $\displaystyle\int_1^\infty \frac{\sin x}{x}\,dx$ | 正負の打ち消し合いでかろうじて収束 |
| **発散** | $\int f$ が収束しない | $\displaystyle\int_1^\infty \frac{dx}{x}$、$\displaystyle\int_{-\infty}^\infty x\,dx$ | 極限が $\pm\infty$ になるか、振動して定まらない |

なお、数値の無限級数 $\sum a_n$ の収束判定でもまったく同じ3分類が現れます。級数の収束判定は次回の[級数の収束判定](node:series_convergence)（第06回）の冒頭で系統的に学びます。

### 4.3 ガンマ関数とベータ関数の定義

広義積分は、新しい特殊関数を定義する道具でもあります。自然数の階乗 $n!$ を正の実数全体へ拡張するのが**ガンマ関数**（[▶ 後編 0:14 から見る](video:calculus_05_3@0:14)）、$[0, 1]$ 上の積分で対をなすのが**ベータ関数**（[▶ 後編 2:33 から見る](video:calculus_05_3@2:33)）です。

:::definition ガンマ関数（オイラーのガンマ関数）
正の実数 $s > 0$ に対して、広義積分
$$\Gamma(s) := \int_0^\infty x^{s-1} e^{-x}\,dx$$
で定まる関数 $\Gamma(s)$ を**ガンマ関数**（Gamma function）という。
:::

:::definition ベータ関数（オイラーの第1種積分）
正の実数 $p > 0,\ q > 0$ に対して、広義積分
$$B(p, q) := \int_0^1 x^{p-1} (1 - x)^{q-1}\,dx$$
で定まる2変数関数 $B(p, q)$ を**ベータ関数**（Beta function）という。
:::

## 5. 定理・公式

### 5.1 基準の物差し $x^{-p}$ と比較判定法

[▶ 前編 2:11 から見る](video:calculus_05_1@2:11)

:::theorem $p$-積分（$x^{-p}$ の収束条件）
実数 $p$ に対して、次が成り立つ。

1. **無限区間（$\infty$ 側）**：
   $$\int_1^\infty \frac{dx}{x^p} = \begin{cases} \dfrac{1}{p - 1} & (p > 1 \text{ のとき収束}) \\[6pt] +\infty & (p \le 1 \text{ のとき発散}) \end{cases}$$
2. **非有界端点（$0$ 側）**：
   $$\int_0^1 \frac{dx}{x^p} = \begin{cases} \dfrac{1}{1 - p} & (p < 1 \text{ のとき収束}) \\[6pt] +\infty & (p \ge 1 \text{ のとき発散}) \end{cases}$$
:::

覚え方のポイントは**対称性と境目 $p = 1$** です。$p = 2$（$1/x^2$）は $\infty$ 側が $1$ で収束・$0$ 側が発散、逆に $p = 1/2$（$1/\sqrt{x}$）は $0$ 側が $2$ で収束・$\infty$ 側が発散します。そして境目の $p = 1$（$1/x$）はどちら側でも発散します。

この物差しと任意の非負関数を比べるのが**比較判定法**です（[▶ 前編 3:30 から見る](video:calculus_05_1@3:30)）。

:::theorem 比較判定法（非負関数）
区間 $[a, \infty)$ 上で関数 $f, g$ が任意の $[a, R]$ 上積分可能であり、常に
$$0 \le f(x) \le g(x) \qquad (x \ge a)$$
を満たすとする。このとき次が成り立つ。
1. $\int_a^\infty g(x)\,dx$ が収束するならば、$\int_a^\infty f(x)\,dx$ も収束し、$\int_a^\infty f(x)\,dx \le \int_a^\infty g(x)\,dx$ である。
2. $\int_a^\infty f(x)\,dx$ が発散するならば、$\int_a^\infty g(x)\,dx$ も発散する。

非有界端点型 $(a, b]$ における広義積分でも、まったく同様の主張が成り立つ。
:::

:::warning $f(x) \ge 0$ の仮定は外せない
比較判定法の証明で $F(R) = \int_a^R f(x)\,dx$ の単調増加性を保証しているのは $f(x) \ge 0$ です。この条件を外すと、たとえば $f(x) = -1 \le 0 = g(x)$ のように $\int_1^\infty g = 0$ が収束しても $\int_1^\infty f = -\infty$ と発散する反例が作れます。符号が変わる関数には次の絶対収束を使います。
:::

実戦では、直接の大小を作る代わりに比の極限を使う**極限比較判定法**（補足）も便利です。$f(x) > 0,\ g(x) > 0$ かつ $\lim_{x \to \infty} \frac{f(x)}{g(x)} = c \in (0, \infty)$ ならば、十分大きい $x$ で $\frac{c}{2}g(x) \le f(x) \le 2c\,g(x)$ となるため、$\int_a^\infty f(x)\,dx$ と $\int_a^\infty g(x)\,dx$ の収束・発散は必ず一致します。

### 5.2 絶対収束と収束の関係

:::theorem 絶対収束 $\Rightarrow$ 収束
$\int_a^\infty |f(x)|\,dx$ が収束するならば、$\int_a^\infty f(x)\,dx$ も収束し、不等式
$$\left|\int_a^\infty f(x)\,dx\right| \le \int_a^\infty |f(x)|\,dx$$
が成り立つ。
:::

この定理の逆は成り立ちません。その代表例が $\int_1^\infty \frac{\sin x}{x}\,dx$（条件収束）であり、第6節で収束と非絶対収束の両方を証明します。

### 5.3 ガウス積分とディリクレ積分

被積分関数の原始関数が初等関数で表せないにもかかわらず、広義積分の値だけは $\pi$ を含む簡潔な式になる2つの名作を挙げます。

:::theorem ガウス積分
[▶ 中編 4:05 から見る](video:calculus_05_2@4:05)

広義積分 $\int_{-\infty}^\infty e^{-x^2}\,dx$ は収束し、その値は
$$\int_{-\infty}^\infty e^{-x^2}\,dx = \sqrt{\pi} \approx 1.772, \qquad \int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2} \approx 0.886$$
である。
:::

:::theorem ディリクレ積分
[▶ 中編 5:13 から見る](video:calculus_05_2@5:13)

広義積分 $\int_0^\infty \frac{\sin x}{x}\,dx$ は条件収束し、その値は
$$\int_0^\infty \frac{\sin x}{x}\,dx = \frac{\pi}{2} \approx 1.571$$
である。
:::

:::warning 値 $\sqrt{\pi}$ と $\pi/2$ の証明は第11回・第12回で回収する
この回（第6節）で証明するのは、ガウス積分の**収束と上界評価**、およびディリクレ積分の**条件収束**までです。値そのものの厳密な導出には1変数の道具だけでは足りないため、以下の後半の回で回収します。

- **ガウス積分の値 $\sqrt{\pi}$**：$I^2 = \iint_{\mathbb{R}^2} e^{-(x^2+y^2)}\,dx\,dy$ を極座標 $(r, \theta)$ へ変換して $\int_0^{2\pi}\!\int_0^\infty e^{-r^2}r\,dr\,d\theta = \pi$ を導く（第11回 [重積分の変数変換](node:change_of_variables)）。
- **ディリクレ積分の値 $\pi/2$**：パラメータ付き積分 $I(t) = \int_0^\infty e^{-tx}\frac{\sin x}{x}\,dx$ を $t$ で微分して $I'(t) = -\frac{1}{1+t^2}$、すなわち $I(t) = \frac{\pi}{2} - \arctan t$ を導き $t \to +0$ の連続性を示す（第12回 [パラメータ付き積分の微分・積分](node:parametric_integral)）。
:::

### 5.4 ガンマ関数とベータ関数の主要公式

:::theorem ガンマ関数の性質
[▶ 後編 1:18 から見る](video:calculus_05_3@1:18) / [▶ 後編 2:00](video:calculus_05_3@2:00)

1. **収束範囲**：$\Gamma(s) = \int_0^\infty x^{s-1}e^{-x}\,dx$ は $s > 0$ のときに限り収束し、$s \le 0$ で発散する。
2. **漸化式**：すべての $s > 0$ に対し $\Gamma(s + 1) = s\,\Gamma(s)$。
3. **階乗の拡張**：$\Gamma(1) = 1$ であり、すべての非負整数 $n = 0, 1, 2, \dots$ に対し $\Gamma(n + 1) = n!$（特に $\Gamma(2) = 1,\ \Gamma(3) = 2,\ \Gamma(4) = 6,\ \Gamma(5) = 24$）。
4. **半整数での値**：$\Gamma\!\left(\dfrac{1}{2}\right) = \sqrt{\pi}$、$\Gamma\!\left(\dfrac{3}{2}\right) = \dfrac{\sqrt{\pi}}{2} \approx 0.886$。
:::

引数と階乗の添字が「$1$ だけずれている」（$\Gamma(n + 1) = n!$）点に注意してください。

:::theorem ベータ関数の性質と公式
[▶ 後編 2:33 から見る](video:calculus_05_3@2:33) / [▶ 後編 3:33](video:calculus_05_3@3:33)

すべての $p > 0,\ q > 0$ に対して、次が成り立つ。
1. **収束と対称性**：$B(p, q) = \int_0^1 x^{p-1}(1 - x)^{q-1}\,dx$ は $p > 0,\ q > 0$ のときに限り収束し、$B(p, q) = B(q, p)$。
2. **ガンマ関数との関係**：
   $$B(p, q) = \frac{\Gamma(p)\,\Gamma(q)}{\Gamma(p + q)}$$
3. **三角関数表示**：
   $$B(p, q) = 2 \int_0^{\pi/2} \sin^{2p-1}\theta\,\cos^{2q-1}\theta\,d\theta$$
:::

:::warning $B(p, q) = \Gamma(p)\Gamma(q)/\Gamma(p + q)$ の証明も第11回で回収する
この関係式は $\Gamma(p)\Gamma(q) = \iint_{[0,\infty)^2} x^{p-1}y^{q-1}e^{-(x+y)}\,dx\,dy$ に変数変換 $x = ut,\ y = u(1-t)$（ヤコビアン $u$）を施して $\Gamma(p+q)B(p,q)$ に分離することで証明します。ガウス積分と同じく、第11回 [重積分の変数変換](node:change_of_variables) で厳密に回収します。
:::

この回で証明するものと、後半の回で回収するものを一覧にしておきます。

| 対象 | 主な結果 | 本回での扱い |
| :--- | :--- | :--- |
| $p$-積分・比較判定法 | $\infty$ 側 $p > 1$、$0$ 側 $p < 1$、$0 \le f \le g$ | 本回（6.1）で証明済み |
| 絶対収束・$\sin x / x$ | 絶対収束 $\Rightarrow$ 収束、$\int_1^\infty \frac{\sin x}{x}\,dx$ は条件収束 | 本回（6.2）で証明済み |
| ガウス積分 | $\int_{-\infty}^\infty e^{-x^2}\,dx = \sqrt{\pi}$ | 収束は本回（6.3）、値 $\sqrt{\pi}$ は第11回で回収 |
| ディリクレ積分 | $\int_0^\infty \frac{\sin x}{x}\,dx = \frac{\pi}{2}$ | 条件収束は本回（6.3）、値 $\frac{\pi}{2}$ は第12回で回収 |
| ガンマ関数 | $s > 0$ で収束、$\Gamma(s+1)=s\Gamma(s)$、$\Gamma(1/2)=\sqrt{\pi}$ | 収束と漸化式は本回（6.4）で証明済み。$\Gamma(1/2)=\sqrt{\pi}$ は置換でガウス積分に帰着（値は第11回で回収） |
| ベータ関数 | 収束・対称性・三角表示・$B = \Gamma\Gamma/\Gamma$ | 収束・対称性・三角表示は本回（6.4）、$B=\Gamma\Gamma/\Gamma$ は第11回で回収 |

## 6. 導出・証明

### 6.1 $p$-積分と比較判定法の証明

:::proof $p$-積分の収束条件
[▶ 前編 2:11 から見る](video:calculus_05_1@2:11)

$p \neq 1$ のとき $x^{-p}$ の原始関数は $\dfrac{x^{1-p}}{1-p}$、$p = 1$ のときは $\log x$ である。

- **$\infty$ 側**：$R > 1$ に対し、$p \neq 1$ なら $\int_1^R x^{-p}\,dx = \dfrac{R^{1-p} - 1}{1 - p}$。$p > 1$ では $1 - p < 0$ より $R \to \infty$ で $R^{1-p} \to 0$ となり $\dfrac{1}{p - 1}$ に収束する。$p < 1$ では $1 - p > 0$ より $R^{1-p} \to +\infty$ で発散。境目の $p = 1$ では $\int_1^R \frac{dx}{x} = \log R \to +\infty$ より発散する。
- **$0$ 側**：$0 < \varepsilon < 1$ に対し、$p \neq 1$ なら $\int_\varepsilon^1 x^{-p}\,dx = \dfrac{1 - \varepsilon^{1-p}}{1 - p}$。$p < 1$ では $1 - p > 0$ より $\varepsilon \to +0$ で $\varepsilon^{1-p} \to 0$ となり $\dfrac{1}{1 - p}$ に収束する。$p > 1$ では $\varepsilon^{1-p} \to +\infty$ で発散。境目の $p = 1$ では $\int_\varepsilon^1 \frac{dx}{x} = -\log \varepsilon \to +\infty$ より発散する。∎
:::

:::proof 比較判定法
[▶ 前編 3:30 から見る](video:calculus_05_1@3:30)

1 を証明する（2 は 1 の対偶である）。$F(R) := \int_a^R f(x)\,dx$ とおく。

1. **単調増加性**：$f(x) \ge 0$ より、$a \le R_1 < R_2$ ならば $F(R_2) - F(R_1) = \int_{R_1}^{R_2} f(x)\,dx \ge 0$。ゆえに $F(R)$ は単調増加である。
2. **上に有界性**：仮定より $\int_a^\infty g(x)\,dx = M < \infty$ が存在し、$g(x) \ge 0$ なので任意の $R \ge a$ で
   $$F(R) = \int_a^R f(x)\,dx \le \int_a^R g(x)\,dx \le M$$
   を満たす。

[実数の連続性](node:real_number_completeness)より上限 $S := \sup_{R \ge a} F(R)$ が有限実数として存在し、$S \le M$ である。任意の $\varepsilon > 0$ に対して上限の定義から $S - \varepsilon < F(R_0) \le S$ となる $R_0 \ge a$ がとれ、単調増加性よりすべての $R \ge R_0$ で $S - \varepsilon < F(R_0) \le F(R) \le S$ となる。よって $\lim_{R \to \infty} F(R) = S \le M$ となり、$\int_a^\infty f(x)\,dx$ は収束する。∎
:::

### 6.2 絶対収束 $\Rightarrow$ 収束と $\sin x / x$ の条件収束の証明

:::proof 絶対収束 $\Rightarrow$ 収束
任意の実数 $x \ge a$ に対して $-|f(x)| \le f(x) \le |f(x)|$ なので、各辺に $|f(x)|$ を加えると
$$0 \le f(x) + |f(x)| \le 2|f(x)|$$
を得る。仮定より $\int_a^\infty 2|f(x)|\,dx = 2\int_a^\infty |f(x)|\,dx$ が収束するので、非負関数に対する比較判定法により $\int_a^\infty \bigl(f(x) + |f(x)|\bigr)\,dx$ も収束する。ここで
$$f(x) = \bigl(f(x) + |f(x)|\bigr) - |f(x)|$$
と書けるから、収束する2つの広義積分の差として $\int_a^\infty f(x)\,dx$ は収束する。さらに各 $R > a$ で $\left|\int_a^R f(x)\,dx\right| \le \int_a^R |f(x)|\,dx$ が成り立つから、$R \to \infty$ の極限をとって $\left|\int_a^\infty f(x)\,dx\right| \le \int_a^\infty |f(x)|\,dx$ を得る。∎
:::

:::proof $\int_1^\infty \frac{\sin x}{x}\,dx$ の条件収束
**ステップ 1（収束の証明：部分積分）**（[▶ 中編 1:32 から見る](video:calculus_05_2@1:32)）

$R > 1$ に対し $\sin x = (-\cos x)'$ とみて部分積分すると、
$$\int_1^R \frac{\sin x}{x}\,dx = \left[-\frac{\cos x}{x}\right]_1^R - \int_1^R \frac{\cos x}{x^2}\,dx = \cos 1 - \frac{\cos R}{R} - \int_1^R \frac{\cos x}{x^2}\,dx$$
となる。$R \to \infty$ のとき、$\left|-\frac{\cos R}{R}\right| \le \frac{1}{R} \to 0$ より境界項は $0$ に収束する。また $\left|\frac{\cos x}{x^2}\right| \le \frac{1}{x^2}$ かつ $\int_1^\infty \frac{dx}{x^2} = 1 < \infty$ より $\int_1^\infty \frac{\cos x}{x^2}\,dx$ は絶対収束して収束する。よって右辺の $R \to \infty$ の極限が存在し、$\int_1^\infty \frac{\sin x}{x}\,dx$ は**収束**する。

**ステップ 2（絶対収束しないことの証明：山の面積の和）**（[▶ 中編 2:46 から見る](video:calculus_05_2@2:46)）

各自然数 $k = 1, 2, \dots$ に対して、区間 $[k\pi, (k+1)\pi]$ 上では $x \le (k+1)\pi$ なので $\frac{1}{x} \ge \frac{1}{(k+1)\pi}$ であり、$|\sin x|$ の1つの山の面積は $\int_{k\pi}^{(k+1)\pi} |\sin x|\,dx = 2$ である。よって
$$\int_{k\pi}^{(k+1)\pi} \frac{|\sin x|}{x}\,dx \ge \frac{1}{(k+1)\pi}\int_{k\pi}^{(k+1)\pi} |\sin x|\,dx = \frac{2}{(k+1)\pi}$$
が成り立つ（たとえば $k = 1$ では $\ge \frac{2}{2\pi} = \frac{1}{\pi} \approx 0.318$、$k = 2$ では $\ge \frac{2}{3\pi} \approx 0.212$）。$k = 1$ から $n$ まで足し合わせると、
$$\int_\pi^{(n+1)\pi} \frac{|\sin x|}{x}\,dx \ge \frac{2}{\pi}\sum_{k=1}^n \frac{1}{k+1}$$
を得る。右辺の調和級数の部分和は、単調減少関数 $1/t$ の積分で下から押さえると
$$\sum_{k=1}^n \frac{1}{k+1} = \frac{1}{2} + \frac{1}{3} + \cdots + \frac{1}{n+1} > \int_2^{n+2} \frac{dt}{t} = \log\frac{n+2}{2} \xrightarrow{n \to \infty} +\infty$$
となる。非負関数より $\int_1^{(n+1)\pi} \frac{|\sin x|}{x}\,dx \ge \int_\pi^{(n+1)\pi} \frac{|\sin x|}{x}\,dx \to +\infty$ だから、$\int_1^\infty \frac{|\sin x|}{x}\,dx$ は発散する。したがって $\int_1^\infty \frac{\sin x}{x}\,dx$ は**条件収束**である。∎
:::

### 6.3 ガウス積分・ディリクレ積分の収束証明

:::proof ガウス積分の収束と上界評価
$e^{-x^2}$ は偶関数なので、$\int_0^\infty e^{-x^2}\,dx$ の収束を示せば十分である。区間を $x = 1$ で分ける。
- $[0, 1]$ 上では $e^{-x^2}$ は連続かつ $0 < e^{-x^2} \le 1$ なので $\int_0^1 e^{-x^2}\,dx \le 1$。
- $x \ge 1$ では $x^2 \ge x$ より $0 < e^{-x^2} \le e^{-x}$。第3節の $\int_1^\infty e^{-x}\,dx = \frac{1}{e}$ と比較判定法から $\int_1^\infty e^{-x^2}\,dx$ は収束し、その値は $\frac{1}{e}$ 以下である。

以上より $\int_{-\infty}^\infty e^{-x^2}\,dx$ は収束し、上界評価
$$\int_{-\infty}^\infty e^{-x^2}\,dx = 2\int_0^\infty e^{-x^2}\,dx \le 2\left(1 + \frac{1}{e}\right) \approx 2.74$$
を得る（真の値 $\sqrt{\pi} \approx 1.772$ と整合している）。∎
:::

:::proof ディリクレ積分の収束確認
$x = 1$ で $[0, 1]$ と $[1, \infty)$ に分ける。$[0, 1]$ 側では $\lim_{x \to 0}\frac{\sin x}{x} = 1$ より $x = 0$ での値を $1$ と補えば連続関数になり、通常の定積分として有限値をもつ（$0$ 側は広義積分ではない）。$[1, \infty)$ 側が条件収束することは 6.2 で証明済みである。よって $\int_0^\infty \frac{\sin x}{x}\,dx$ は条件収束する。なお第1の山 $[0, \pi]$ だけの面積は約 $1.852$ であり、以降の正負の山が打ち消し合って $\frac{\pi}{2} \approx 1.571$ に落ち着く。∎
:::

### 6.4 ガンマ関数・ベータ関数の諸性質の証明

:::proof ガンマ関数の収束範囲（$s > 0$）
$0$ 側（$s < 1$ で非有界）と $\infty$ 側の両方が広義になり得るため、$x = 1$ で $\int_0^1 + \int_1^\infty$ に分ける。

1. **$0$ 側（$[0, 1]$）**：$0 < x \le 1$ で $e^{-1} \le e^{-x} \le 1$ なので
   $$e^{-1} x^{s-1} \le x^{s-1} e^{-x} \le x^{s-1}$$
   が成り立つ。$x^{s-1} = x^{-(1-s)}$ だから、$p$-積分の判定（$1 - s < 1 \iff s > 0$）と比較判定法により、$s > 0$ で収束し $s \le 0$ で発散する。
2. **$\infty$ 側（$[1, \infty)$）**：任意の実数 $s$ に対し、自然数 $k > s - 1$ をとれば $e^{x/2} > \frac{(x/2)^k}{k!}$ から $\lim_{x \to \infty} x^{s-1} e^{-x/2} = 0$ が従う。よって連続関数 $x^{s-1}e^{-x/2}$ は $[1, \infty)$ 上で有界であり、ある定数 $C > 0$ に対して
   $$0 < x^{s-1} e^{-x} = \bigl(x^{s-1}e^{-x/2}\bigr) e^{-x/2} \le C\,e^{-x/2} \qquad (x \ge 1)$$
   が成り立つ。$\int_1^\infty e^{-x/2}\,dx = 2e^{-1/2} < \infty$ より、$\infty$ 側は**すべての実数 $s$** で収束する。

したがって両側がともに収束する条件は $s > 0$ である。∎
:::

:::proof 漸化式 $\Gamma(s + 1) = s\,\Gamma(s)$ と $\Gamma(n + 1) = n!$
[▶ 後編 1:18 から見る](video:calculus_05_3@1:18)

$s > 0$ とし、$0 < \varepsilon < R$ 上で $e^{-x} = (-e^{-x})'$ として部分積分を行う。
$$\int_\varepsilon^R x^s e^{-x}\,dx = \Bigl[-x^s e^{-x}\Bigr]_\varepsilon^R + s\int_\varepsilon^R x^{s-1}e^{-x}\,dx = \varepsilon^s e^{-\varepsilon} - R^s e^{-R} + s\int_\varepsilon^R x^{s-1}e^{-x}\,dx$$
$s > 0$ より $\varepsilon \to +0$ で $\varepsilon^s e^{-\varepsilon} \to 0$、また $R \to \infty$ で $R^s e^{-R} \to 0$ なので境界項は消え、$\Gamma(s + 1) = s\,\Gamma(s)$ を得る。さらに $\Gamma(1) = \int_0^\infty e^{-x}\,dx = \lim_{R \to \infty}(1 - e^{-R}) = 1 = 0!$ だから、数学的帰納法よりすべての非負整数 $n$ で $\Gamma(n + 1) = n!$ である。∎
:::

:::proof $\Gamma(1/2) = \sqrt{\pi}$ と $\Gamma(3/2) = \sqrt{\pi}/2$
[▶ 後編 2:00 から見る](video:calculus_05_3@2:00)

$\Gamma\!\left(\frac{1}{2}\right) = \int_0^\infty x^{-1/2} e^{-x}\,dx$ において $x = t^2$（$t > 0$）と置換すると、$dx = 2t\,dt$、$x^{-1/2}\,dx = 2\,dt$ となる。よってガウス積分より
$$\Gamma\!\left(\frac{1}{2}\right) = 2 \int_0^\infty e^{-t^2}\,dt = \sqrt{\pi}$$
を得る。漸化式を使えば $\Gamma\!\left(\frac{3}{2}\right) = \frac{1}{2}\Gamma\!\left(\frac{1}{2}\right) = \frac{\sqrt{\pi}}{2} \approx 0.886$ である。∎
:::

:::proof ベータ関数の収束（$p, q > 0$）・対称性・三角関数表示
[▶ 後編 3:33 から見る](video:calculus_05_3@3:33)

1. **収束と対称性**：$[0, 1]$ を $x = 1/2$ で分けると、$0$ 側では $(1-x)^{q-1}$ が正の有界関数（$2^{-(q-1)}$ と $1$ の間）なので $x^{p-1}$ の収束条件 $p > 0$ が必要十分。$1$ 側も $t = 1 - x$ と置換すれば $t^{q-1}$ の収束条件 $q > 0$ が必要十分になる。同じ置換 $t = 1 - x$（$dx = -dt$）を $[0, 1]$ 全体に施せば $B(p, q) = B(q, p)$ が直ちに従う。
2. **三角関数表示**：$x = \sin^2\theta$（$0 \le \theta \le \pi/2$）と置換すると、$1 - x = \cos^2\theta$、$dx = 2\sin\theta\cos\theta\,d\theta$、$x: 0 \to 1$ は $\theta: 0 \to \pi/2$ に対応するから
   $$B(p, q) = \int_0^{\pi/2} (\sin^2\theta)^{p-1} (\cos^2\theta)^{q-1} \cdot 2\sin\theta\cos\theta\,d\theta = 2 \int_0^{\pi/2} \sin^{2p-1}\theta\,\cos^{2q-1}\theta\,d\theta$$
   を得る（端点で非有界な場合も $[\delta, \pi/2 - \delta]$ 上の置換積分の極限として同様に成り立つ）。∎
:::

## 7. 図解・グラフ

:::figure{src="figures/xp_tails.svg" alt="x のマイナス p 乗の 0 側と無限大側の収束・発散の比較グラフ"}
**図1** $p = 1/2, 1, 2$ における $y = x^{-p}$。左（$0$ 側）では $p < 1$（青線 $x^{-1/2}$）の面積が有限値 $2$ になり、右（$\infty$ 側）では $p > 1$（赤線 $x^{-2}$）の面積が有限値 $1$ になる。境目の $p = 1$（灰破線 $1/x$）はどちら側でも発散する。
:::

:::figure{src="figures/sinc_lobes.svg" alt="sin x / x の正負の打ち消し合いと |sin x| / x の発散の比較グラフ"}
**図2** 左は $y = \sin x / x$。正の面積と負の面積が交互に打ち消し合って有限値 $\pi/2$ に収束する（条件収束）。右は $y = |\sin x| / x$。各区間 $[k\pi, (k+1)\pi]$ の山の面積が下界 $\frac{2}{(k+1)\pi}$ を上回り、調和級数として発散する。
:::

:::figure{src="figures/gaussian_and_gamma.svg" alt="ガウス積分の被積分関数とガンマ関数のグラフ"}
**図3** 左はガウス積分（全面積 $\sqrt{\pi} \approx 1.772$、右半分の面積 $\sqrt{\pi}/2 \approx 0.886$）。右はガンマ関数 $\Gamma(s)$（$s > 0$）。$s = 1, 2, 3, 4$ で階乗 $0!, 1!, 2!, 3!$ を通り、半整数 $s = 1/2, 3/2$ で $\sqrt{\pi}, \sqrt{\pi}/2$ をとる。
:::

:::figure{src="figures/beta_integrands.svg" alt="ベータ関数の被積分関数の 3 パターンの形状比較グラフ"}
**図4** ベータ関数の被積分関数 $x^{p-1}(1 - x)^{q-1}$ の比較。$(p, q) = (2, 3), (3, 4)$ は有界な多項式曲線だが、$(p, q) = (1/2, 1/2)$ は両端 $x = 0, 1$ で発散しつつ広義積分は収束して値 $\pi$ をとる（問5）。
:::

## 8. 応用例

### 8.1 比較判定法と絶対収束の実戦例

:::example 例1（$\infty$ 側の収束）：$\displaystyle\int_1^\infty \frac{dx}{x^3 + 1}$
[▶ 前編 4:59 から見る](video:calculus_05_1@4:59)

$x \ge 1$ で $x^3 + 1 > x^3 > 0$ なので
$$0 < \frac{1}{x^3 + 1} < \frac{1}{x^3}$$
（たとえば $x = 1$ で $\frac{1}{2} < 1$、$x = 2$ で $\frac{1}{9} < \frac{1}{8}$）。$\int_1^\infty x^{-3}\,dx = \frac{1}{3 - 1} = \frac{1}{2}$ が収束するから、比較判定法により元の積分も収束する（実際の数値は約 $0.374 < 0.5$）。なお極限比較法でも $\lim_{x \to \infty}\frac{1/(x^3+1)}{1/x^3} = 1$ から直ちに収束が分かる。
:::

:::example 例2（$0$ 側の収束）：$\displaystyle\int_0^1 \frac{e^x}{\sqrt{x}}\,dx$
[▶ 前編 5:34 から見る](video:calculus_05_1@5:34)

$0 < x \le 1$ で $e^x \le e$ なので
$$0 < \frac{e^x}{\sqrt{x}} \le e\,x^{-1/2}$$
を得る。右辺の広義積分は $p = \frac{1}{2} < 1$ より $\int_0^1 e\,x^{-1/2}\,dx = 2e \approx 5.44$ と収束するから、比較判定法により元の積分も収束する（実際の数値は約 $2.93 < 5.44$）。
:::

:::example 例3（発散の証明）：$\displaystyle\int_2^\infty \frac{dx}{\log x}$
[▶ 前編 6:01 から見る](video:calculus_05_1@6:01)

$h(x) = x - 1 - \log x$ とおくと $h(1) = 0$、$x > 1$ で $h'(x) = 1 - \frac{1}{x} > 0$ なので、すべての $x > 1$ で $0 < \log x < x - 1 < x$ である。逆数をとると $x \ge 2$ で
$$\frac{1}{\log x} > \frac{1}{x} > 0$$
となる（$x = 2$ で $\frac{1}{\log 2} \approx 1.44 > 0.5$、$x = 10$ で $\frac{1}{\log 10} \approx 0.434 > 0.1$）。$\int_2^\infty \frac{dx}{x} = \lim_{R \to \infty}(\log R - \log 2) = +\infty$ より、比較判定法から元の積分も**発散**する。
:::

:::example 例4（絶対収束）：$\displaystyle\int_1^\infty \frac{\sin x}{x^2}\,dx$
[▶ 中編 1:17 から見る](video:calculus_05_2@1:17)

$x \ge 1$ で $|\sin x| \le 1$ より $0 \le \left|\frac{\sin x}{x^2}\right| \le \frac{1}{x^2}$。$\int_1^\infty \frac{dx}{x^2} = 1$ が収束するので比較判定法から絶対収束し、5.2 の定理より元の積分も収束する（値は $[-1, 1]$ の範囲にあり、数値は約 $0.504$）。
:::

### 8.2 ベータ関数・三角関数積分の計算例

:::example 例5：$B(2, 3) = \dfrac{1}{12}$ の2通りの計算
[▶ 後編 3:10 から見る](video:calculus_05_3@3:10)

1. **直接展開**：
   $$B(2, 3) = \int_0^1 x(1 - x)^2\,dx = \int_0^1 (x - 2x^2 + x^3)\,dx = \frac{1}{2} - \frac{2}{3} + \frac{1}{4} = \frac{1}{12}$$
2. **ガンマ関数公式**：
   $$B(2, 3) = \frac{\Gamma(2)\,\Gamma(3)}{\Gamma(5)} = \frac{1!\cdot 2!}{4!} = \frac{2}{24} = \frac{1}{12}$$

次数が上がると展開は急激に煩雑になりますが、公式を使えば階乗の約分だけで計算できます。
:::

:::example 例6：$\displaystyle\int_0^{\pi/2} \sin^2\theta\,\cos^2\theta\,d\theta$
[▶ 後編 3:33 から見る](video:calculus_05_3@3:33)

三角関数表示 $B(p, q) = 2\int_0^{\pi/2}\sin^{2p-1}\theta\,\cos^{2q-1}\theta\,d\theta$ と指数を見比べると、$2p - 1 = 2 \implies p = \frac{3}{2}$、$2q - 1 = 2 \implies q = \frac{3}{2}$ です。よって
$$\int_0^{\pi/2} \sin^2\theta\,\cos^2\theta\,d\theta = \frac{1}{2}\,B\!\left(\frac{3}{2}, \frac{3}{2}\right) = \frac{1}{2}\cdot\frac{\Gamma(3/2)\,\Gamma(3/2)}{\Gamma(3)} = \frac{1}{2}\cdot\frac{(\sqrt{\pi}/2)^2}{2!} = \frac{\pi}{16}$$
と求まります。倍角公式で検算しても $\sin^2\theta\cos^2\theta = \frac{1}{4}\sin^2 2\theta = \frac{1 - \cos 4\theta}{8}$ となり、$\int_0^{\pi/2} \frac{1 - \cos 4\theta}{8}\,d\theta = \frac{\pi}{16}$ で完全に一致します。
:::

### 8.3 判断フロー・他分野へのつながり・Python での確認

広義積分に出会ったときは、次の5ステップで整理すると迷いません。

1. **特異点・無限遠をすべて洗い出す**：2か所以上あれば中間点で分割し、すべてが独立に収束するかを調べる。
2. **原始関数が求まるかを見る**：初等的に積分できるなら定義どおり極限をとる。
3. **非負関数（$f \ge 0$）なら比較判定法**：$x^{-p}$ や $e^{-\alpha x}$ と比べる（$0$ 側は $p < 1$、$\infty$ 側は $p > 1$、$p = 1$ は両側発散）。
4. **符号が変わるなら絶対収束 $\to$ 部分積分**：まず $|f|$ で絶対収束を調べ、だめなら部分積分で条件収束を調べる。
5. **値を求めるなら特殊関数へ帰着**：$e^{-x^2}$ 型はガウス積分、$x^{s-1}e^{-x}$ 型はガンマ関数、$x^{p-1}(1-x)^{q-1}$ 型や $\sin^m\theta\cos^n\theta$ 型はベータ関数へ置換する。

他分野でも本回の積分は中核を担います（補足）。
- **確率・統計（正規分布の正規化）**：ガウス積分で $t = x/\sqrt{2}$ と置換すると $\frac{1}{\sqrt{2\pi}}\int_{-\infty}^\infty e^{-x^2/2}\,dx = 1$ となり、標準正規分布の全面積が $1$ になる根拠を与えます（[二項分布と正規分布](node:mb_binomial_normal)）。カイ二乗分布・ガンマ分布・ベータ分布もそのまま本回の特殊関数で定義されます。
- **高次元幾何学（$d$ 次元単位球の体積）**：$\mathbb{R}^d$ の単位球 $\{x \in \mathbb{R}^d : |x| \le 1\}$ の体積は $V_d = \frac{\pi^{d/2}}{\Gamma(d/2 + 1)}$ と1本の式で表せ、$d = 2$ で $\pi$、$d = 3$ で $\frac{4}{3}\pi$、$d = 4$ で $\frac{\pi^2}{2}$ を与えます。

:::code{lang="python" title="Python（sympy）で広義積分と特殊関数を確かめる"}
```python
import sympy as sp

x, theta = sp.symbols("x theta", positive=True)

print("∫_1^∞ e^(-x) dx        =", sp.integrate(sp.exp(-x), (x, 1, sp.oo)))
print("∫_-∞^∞ e^(-x^2) dx     =", sp.integrate(sp.exp(-x**2), (x, -sp.oo, sp.oo)))
print("∫_0^∞ sin(x)/x dx      =", sp.integrate(sp.sin(x) / x, (x, 0, sp.oo)))
print("Γ(1/2), Γ(3/2), Γ(5/2) =", sp.gamma(sp.Rational(1, 2)), sp.gamma(sp.Rational(3, 2)), sp.gamma(sp.Rational(5, 2)))
print("B(2, 3), B(3, 4)       =", sp.beta(2, 3), sp.beta(3, 4))
print("∫_0^(π/2) sin^2 cos^2  =", sp.integrate(sp.sin(theta)**2 * sp.cos(theta)**2, (theta, 0, sp.pi / 2)))

val_ex1 = sp.Integral(1 / (x**3 + 1), (x, 1, sp.oo)).evalf(6)
val_q1 = sp.Integral(1 / (x**2 + sp.sqrt(x)), (x, 1, sp.oo)).evalf(6)
print(f"∫_1^∞ dx/(x^3+1) ≈ {val_ex1} (< 0.5)")
print(f"∫_1^∞ dx/(x^2+√x) ≈ {val_q1} (< 1.0)")
```
:::

これを実行すると、上から順に `exp(-1)`、`sqrt(pi)`、`pi/2`、`sqrt(pi) sqrt(pi)/2 3*sqrt(pi)/4`、`1/12 1/60`、`pi/16`、および数値評価 `0.373551`（$< 0.5$）、`0.747101`（$< 1.0$）が出力されます（実は $u = \sqrt{x}$ と置換すると $\int_1^\infty \frac{dx}{x^2+\sqrt{x}} = 2\int_1^\infty \frac{du}{u^3+1}$ であり、後者は前者のちょうど 2 倍になっています）。

## 9. 演習問題と解答

まず自分で解いてから、「解答を見る」を開いてください。問1〜問3 は講義の確認問題です（[▶ 後編 4:38 から見る](video:calculus_05_3@4:38)、解答は [▶ 後編 5:29](video:calculus_05_3@5:29)）。問4〜問7 は理解を深めるための追加問題です。

:::exercise{id="q1"} 問1（講義の確認問題1：比較判定法）
広義積分 $\displaystyle\int_1^\infty \frac{dx}{x^2 + \sqrt{x}}$ が収束するか発散するかを判定せよ。

:::solution
**答え：収束する。**

$x \ge 1$ に対して $\sqrt{x} > 0$ なので $x^2 + \sqrt{x} > x^2 > 0$。逆数をとると
$$0 < \frac{1}{x^2 + \sqrt{x}} < \frac{1}{x^2}$$
（たとえば $x = 1$ で $\frac{1}{2} < 1$、$x = 4$ で $\frac{1}{18} < \frac{1}{16}$）。右辺の $\int_1^\infty \frac{dx}{x^2} = 1$ は $p = 2 > 1$ で収束するため、比較判定法により元の広義積分は収束する（値は $1$ 未満、数値は約 $0.747$）。
:::
:::

:::exercise{id="q2"} 問2（講義の確認問題2：半整数のガンマ関数）
$\Gamma\!\left(\dfrac{5}{2}\right)$ の値を求めよ。

:::solution
**答え：$\dfrac{3\sqrt{\pi}}{4}$。**

漸化式 $\Gamma(s + 1) = s\,\Gamma(s)$ を2回適用し、$\Gamma\!\left(\frac{1}{2}\right) = \sqrt{\pi}$ を用いると
$$\Gamma\!\left(\frac{5}{2}\right) = \frac{3}{2}\,\Gamma\!\left(\frac{3}{2}\right) = \frac{3}{2} \cdot \frac{1}{2}\,\Gamma\!\left(\frac{1}{2}\right) = \frac{3\sqrt{\pi}}{4} \approx 1.329$$
検算：$\Gamma(2) = 1! = 1$、$\Gamma(3) = 2! = 2$ であり、$s = 2.5$ での値 $1.329$ がたしかに $1$ と $2$ の間に入っている。
:::
:::

:::exercise{id="q3"} 問3（講義の確認問題3：ベータ関数の計算）
定積分 $\displaystyle\int_0^1 x^2 (1 - x)^3\,dx$ の値をベータ関数を用いて求めよ。

:::solution
**答え：$\dfrac{1}{60}$。**

$B(p, q) = \int_0^1 x^{p-1}(1 - x)^{q-1}\,dx$ と比べると $p - 1 = 2 \implies p = 3$、$q - 1 = 3 \implies q = 4$（指数に $1$ を足す点に注意）。よって
$$\int_0^1 x^2(1 - x)^3\,dx = B(3, 4) = \frac{\Gamma(3)\,\Gamma(4)}{\Gamma(7)} = \frac{2!\cdot 3!}{6!} = \frac{2 \times 6}{720} = \frac{12}{720} = \frac{1}{60}$$
:::
:::

:::exercise{id="q4"} 問4（問2の応用：三角関数のべき乗の積分）
定積分 $\displaystyle\int_0^{\pi/2} \sin^4\theta\,d\theta$ の値を、ベータ関数の三角関数表示と問2の結果を用いて求めよ。

:::solution
**答え：$\dfrac{3\pi}{16}$。**

$\sin^4\theta = \sin^4\theta\,\cos^0\theta$ を $2\int_0^{\pi/2}\sin^{2p-1}\theta\,\cos^{2q-1}\theta\,d\theta = B(p, q)$ と比較すると、$2p - 1 = 4 \implies p = \frac{5}{2}$、$2q - 1 = 0 \implies q = \frac{1}{2}$。問2の $\Gamma(5/2) = \frac{3\sqrt{\pi}}{4}$ と $\Gamma(1/2) = \sqrt{\pi}$、$\Gamma(3) = 2! = 2$ より
$$\int_0^{\pi/2} \sin^4\theta\,d\theta = \frac{1}{2}\,B\!\left(\frac{5}{2}, \frac{1}{2}\right) = \frac{1}{2}\cdot\frac{\Gamma(5/2)\,\Gamma(1/2)}{\Gamma(3)} = \frac{1}{2}\cdot\frac{\frac{3\sqrt{\pi}}{4}\cdot\sqrt{\pi}}{2} = \frac{3\pi}{16}$$
:::
:::

:::exercise{id="q5"} 問5（両端で非有界な広義積分）
広義積分 $\displaystyle\int_0^1 \frac{dx}{\sqrt{x(1 - x)}}$ が収束することを示し、その値を求めよ。

:::solution
**答え：収束し、値は $\pi$。**

**収束の証明**：$x \to +0$ と $x \to 1 - 0$ の両端で非有界なため、$x = 1/2$ で分割する。
- $0 < x \le \frac{1}{2}$ では $1 - x \ge \frac{1}{2}$ ゆえ $0 < \frac{1}{\sqrt{x(1-x)}} \le \frac{\sqrt{2}}{\sqrt{x}}$。$\int_0^{1/2}\frac{\sqrt{2}}{\sqrt{x}}\,dx = 2 < \infty$ なので比較判定法より収束。
- $\frac{1}{2} \le x < 1$ では $x \ge \frac{1}{2}$ ゆえ $0 < \frac{1}{\sqrt{x(1-x)}} \le \frac{\sqrt{2}}{\sqrt{1-x}}$。同様に収束。

よって両端とも独立に収束し、元の広義積分は収束する。

**値の計算**：被積分関数は $x^{1/2-1}(1-x)^{1/2-1}$ なので
$$\int_0^1 \frac{dx}{\sqrt{x(1 - x)}} = B\!\left(\frac{1}{2}, \frac{1}{2}\right) = \frac{\Gamma(1/2)\,\Gamma(1/2)}{\Gamma(1)} = \frac{\sqrt{\pi}\cdot\sqrt{\pi}}{1} = \pi$$
（別解：$x = \sin^2\theta$ と置換すると $dx = 2\sin\theta\cos\theta\,d\theta$、$\sqrt{x(1-x)} = \sin\theta\cos\theta$ より $\int_0^{\pi/2} 2\,d\theta = \pi$。）
:::
:::

:::exercise{id="q6"} 問6（符号が変わる広義積分の判定）
広義積分 $\displaystyle\int_1^\infty \frac{\cos x}{x\sqrt{x}}\,dx$ は絶対収束するか、条件収束するか、発散するかを判定せよ。

:::solution
**答え：絶対収束する（ゆえに収束する）。**

$x \ge 1$ で $|\cos x| \le 1$、$x\sqrt{x} = x^{3/2}$ より
$$0 \le \left|\frac{\cos x}{x\sqrt{x}}\right| \le \frac{1}{x^{3/2}}$$
右辺は $p = \frac{3}{2} > 1$ の $p$-積分で $\int_1^\infty x^{-3/2}\,dx = \frac{1}{3/2 - 1} = 2 < \infty$。比較判定法により $\int_1^\infty \left|\frac{\cos x}{x\sqrt{x}}\right|\,dx$ が収束するので、元の積分は**絶対収束**し、したがって収束する（また $\left|\int_1^\infty \frac{\cos x}{x\sqrt{x}}\,dx\right| \le 2$ である）。
:::
:::

:::exercise{id="q7"} 問7（$0$ 側での発散）
広義積分 $\displaystyle\int_0^1 \frac{e^x}{x}\,dx$ が発散することを比較判定法で示せ（8.1 例2 の $\int_0^1 \frac{e^x}{\sqrt{x}}\,dx$ との違いを確認せよ）。

:::solution
**答え：発散する。**

$0 < x \le 1$ において $e^x > e^0 = 1$ なので
$$\frac{e^x}{x} > \frac{1}{x} > 0$$
$p = 1$ の $p$-積分は $0$ 側で $\int_0^1 \frac{dx}{x} = \lim_{\varepsilon \to +0}(-\log\varepsilon) = +\infty$ と発散するから、比較判定法により $\int_0^1 \frac{e^x}{x}\,dx$ も発散する。例2では分母が $x^{1/2}$（$p = 1/2 < 1$）だったが、分母が $x^1$（$p = 1$）になると境目を超えて発散に転じる。
:::
:::

## 10. 関連する知識ノード

- 前提：[実数の連続性](node:real_number_completeness) — 比較判定法の証明を支える単調有界な関数の収束（上限の存在）。
- 前提：[リーマン積分と微分積分学の基本定理](node:riemann_integral) — 広義積分の土台となる有界閉区間上の定積分。
- 前提：[置換積分・部分積分・有理関数の積分](node:integration_techniques) — 条件収束の証明・ガンマ関数の漸化式・ベータ関数の三角関数表示で使用。
- 前提：[テイラー展開とマクローリン展開](text:calc_03_taylor) — $e^{x/2} > (x/2)^k/k!$ や $\log x < x - 1$ の評価の背景。
- この回：[広義積分と収束判定](node:improper_integral) / [ガウス積分](node:gaussian_integral) / [ガンマ関数とベータ関数](node:gamma_beta)
- 次の回：[級数の収束判定](node:series_convergence)（第06回） — 広義積分と完全に並行する無限級数の比較判定・絶対収束・条件収束を学ぶ。
- 回収先：[重積分の変数変換](node:change_of_variables)（第11回） — 本回で保留にした**ガウス積分の値 $\sqrt{\pi}$** と **$B(p, q) = \frac{\Gamma(p)\Gamma(q)}{\Gamma(p+q)}$** を2重積分の変数変換で厳密に証明する。
- 回収先：[パラメータ付き積分の微分・積分](node:parametric_integral)（第12回） — 本回で保留にした**ディリクレ積分の値 $\frac{\pi}{2}$** を $I(t) = \int_0^\infty e^{-tx}\frac{\sin x}{x}\,dx$ の微分で厳密に証明する。
- 応用：[二項分布と正規分布](node:mb_binomial_normal) — ガウス積分が標準正規分布の確率密度の正規化定数として働く場面。

:::note 第05回のまとめ
[▶ 後編 6:50 から見る](video:calculus_05_3@6:50)

- 広義積分は有界閉区間上の定積分の極限。両端が広義なら中間点で分けて**両方独立に**収束を調べる（コーシーの主値と区別）。
- 基準の物差し $x^{-p}$ は $p = 1$ が境目（$0$ 側 $p < 1$、$\infty$ 側 $p > 1$ で収束）。非負関数は比較判定法、符号が変わる関数は絶対収束・条件収束（$\sin x / x$）。
- ガウス積分 $\sqrt{\pi}$・ディリクレ積分 $\pi/2$・ガンマ関数 $\Gamma(s)$・ベータ関数 $B(p, q)$ が広義積分によって1本につながる。
:::
