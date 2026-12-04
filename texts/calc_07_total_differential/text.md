1変数関数では点 $a$ に近づく向きは右と左の2通りしかありませんでしたが、平面 $\mathbb{R}^2$ や空間 $\mathbb{R}^n$ では直線・放物線・うずまきなど無数の経路が存在します。その結果、1変数では起こらなかった「近づく経路によって極限が変わる」「すべての方向で微分できるのに不連続」という現象が現れます。本章では $\mathbb{R}^n$ の距離と開集合・閉集合から出発し、偏微分・方向微分の限界を反例で確かめたうえで、1枚の接平面による一次近似として**全微分**と**ヤコビ行列**を導入します。

このテキストは講義動画（第07回 前編・中編・後編）の内容を、動画を見なくても読めるように組み直したものです。各節の「▶」から、動画の対応する場面へ移動できます。

## 1. 学習目的

この章を終えたとき、次のことができるようになるのが目標です。

1. $\mathbb{R}^n$ の**ユークリッド距離**・$\delta$ 近傍・開集合・閉集合・有界閉集合を定義でき、有界閉集合上の連続関数の最大値・最小値の定理の主張を述べられる。
2. 多変数の極限と連続を $\varepsilon$-$\delta$ 論法で定義でき、距離の不等式で極限を示すことと、経路依存の反例（$\frac{xy}{x^2+y^2}$、$\frac{x^2 y}{x^4+y^2}$）で極限非存在を示すことができる。
3. **偏微分**・**方向微分**・**全微分**（一次近似 $f(a+h) = f(a) + Df(a)h + o(|h|)$）の違いを、反例 $\frac{xy}{x^2+y^2}$・$\frac{x^2 y}{x^4+y^2}$・$\sqrt{|xy|}$ を用いて説明できる。
4. 「全微分可能 $\Rightarrow$ 連続・偏微分可能・$D_u f = \nabla f \cdot u$」および「偏導関数が近傍で存在しその点で連続（特に $C^1$ 級）$\Rightarrow$ 全微分可能」を証明でき、逆の反例 $(x^2+y^2)\sin(1/\sqrt{x^2+y^2})$ も含めた包含関係を整理できる。
5. 曲面 $z = f(x, y)$ の**接平面**と法線ベクトル、および勾配ベクトル $\nabla f$ が最急上昇の向きを与える理由を説明・計算できる。
6. 写像 $F: \mathbb{R}^n \to \mathbb{R}^m$ の**ヤコビ行列**（列ベクトル規約）と**ヤコビアン** $\det J_F$ を計算できる（極座標変換で $\det J = r$）。

:::note 講義動画との対応
- 前編（$\mathbb{R}^n$ の距離・開閉集合・多変数の極限と連続・経路依存の反例）：[▶ 前編 0:40 から見る](video:calculus_07_1@0:40)
- 中編（偏微分・方向微分・2つの反例・全微分の定義）：[▶ 中編 0:13 から見る](video:calculus_07_2@0:13)
- 後編（全微分の性質・$C^1$ 十分条件・包含関係・接平面・ヤコビ行列・確認問題）：[▶ 後編 0:05 から見る](video:calculus_07_3@0:05)
:::

## 2. 前提知識

次の内容を使います。あやふやなところがあれば、先にリンク先の知識ノードを確認してください。

- **$\varepsilon$-$\delta$ 論法**（[ε-δ 論法と極限](node:epsilon_delta)）：1変数の絶対値 $|x - a|$ を $\mathbb{R}^n$ のユークリッド距離に置き換えることで、多変数の極限・連続を定義します。
- **ボルツァーノ＝ワイエルシュトラスの定理と最大値・最小値の定理**（[ボルツァーノ＝ワイエルシュトラスの定理とコーシー列](node:bolzano_weierstrass_cauchy)、[連続関数の基本定理](node:continuous_function)）：有界閉区間 $[a, b]$ の多変数版が「有界閉集合 $K \subset \mathbb{R}^n$」です。
- **平均値の定理と 1 変数の微分可能反例**（[平均値の定理とロピタルの定理](node:mean_value_theorem)）：$C^1 \Rightarrow$ 全微分可能の証明で、各変数ごとに 1 変数の平均値の定理

$$g(a + h) - g(a) = g'(a + \theta h)\,h \qquad (0 < \theta < 1)$$

  を使います。また「微分可能だが $C^1$ でない」1 変数反例 $x^2 \sin(1/x)$ の 2 変数版が登場します。
- **ランダウの記号 $o(\cdot)$**（[テイラー展開とマクローリン展開](text:calc_03_taylor)）：全微分の誤差項 $o(|h|)$（$|h| \to 0$ で $o(|h|)/|h| \to 0$）で使います。
- **行列と線型写像**（[行列と線型写像](node:linear_algebra_matrix)）：ヤコビ行列は線型写像の表現行列であり、列ベクトル規約（行＝出力成分、列＝入力変数）をそのまま引き継ぎます。

## 3. 具体例：経路で値が変わる極限と、1枚の平面による近似

定義に入る前に、多変数の世界で起きる対照的な2つの現象を数値と簡単な式で見ておきましょう。

まず、$\mathbb{R}^2$ の2点 $(1, 2)$ と $(4, 6)$ の距離は三平方の定理より $\sqrt{(4-1)^2 + (6-2)^2} = \sqrt{3^2 + 4^2} = 5$ です。このように距離が決まると、原点 $(0, 0)$ への近づき方を議論できます。

1つ目は、**近づく経路によって極限が変わる関数** $f(x, y) = \dfrac{xy}{x^2 + y^2}$（$(x, y) \neq (0, 0)$）です。
- 直線 $y = x$ に沿って原点へ近づくと、$f(x, x) = \dfrac{x^2}{2x^2} = \dfrac{1}{2}$。
- 直線 $y = -x$ に沿って近づくと、$f(x, -x) = \dfrac{-x^2}{2x^2} = -\dfrac{1}{2}$。
- $x$ 軸（$y = 0$）上では常に $f(x, 0) = 0$。

同じ原点に向かっているのに、どの道を通るかで極限が $\frac{1}{2}, -\frac{1}{2}, 0$ とばらばらになってしまいます。

2つ目は、対照的に**滑らかに振る舞う放物面** $f(x, y) = x^2 + y^2$ です。点 $a = (1, 2)$ から $(h_1, h_2)$ だけ動いた増分を展開すると、

$$f(1 + h_1, 2 + h_2) = (1 + h_1)^2 + (2 + h_2)^2 = 5 + (2h_1 + 4h_2) + (h_1^2 + h_2^2)$$

となります。たとえば $h = (0.01, 0.02)$ とすると、一次の項 $2h_1 + 4h_2 = 0.10$、2次の誤差項 $h_1^2 + h_2^2 = 0.0005$ で、真の増分 $0.1005$ をきわめて高い精度で1枚の平面 $z = 5 + 2(x - 1) + 4(y - 2)$ が当てています。

ここで次の2つの問いが自然に浮かびます。

1. 無数の経路がある $\mathbb{R}^n$ で、「極限が存在する」ことをどうやって厳密に定義し、どう証明するか。
2. $x$ 軸や $y$ 軸に沿った微分（偏微分）だけでは捉えきれない「1枚の平面で滑らかに近似できる」という性質を、どうやって定義し判定するか。

第4節と第5節でこれらに明確な答えを与えます。

## 4. 定義・基本概念

### 4.1 $\mathbb{R}^n$ のユークリッド距離・近傍・開集合・閉集合

[▶ 前編 0:40 から見る](video:calculus_07_1@0:40)

:::definition ユークリッド距離
$\mathbb{R}^n$ の2点 $x = (x_1, \dots, x_n),\ y = (y_1, \dots, y_n)$ に対して、その**ユークリッド距離**を
$$|x - y| := \sqrt{(x_1 - y_1)^2 + (x_2 - y_2)^2 + \cdots + (x_n - y_n)^2}$$
と定める。ユークリッド距離は次の3つの基本性質を満たす。
1. **非負性**：$|x - y| \ge 0$、かつ $|x - y| = 0 \iff x = y$。
2. **対称性**：$|x - y| = |y - x|$。
3. **三角不等式**：任意の $x, y, z \in \mathbb{R}^n$ に対し $|x - z| \le |x - y| + |y - z|$。
:::

距離が決まると、1変数の開区間 $(a - \delta, a + \delta)$ を $\mathbb{R}^n$ へ拡張した「近傍」と、開集合・閉集合が定義できます（[▶ 前編 1:22 から見る](video:calculus_07_1@1:22)）。

:::definition $\delta$ 近傍・開集合・閉集合・有界閉集合
- 点 $a \in \mathbb{R}^n$ と $\delta > 0$ に対し、$B_\delta(a) := \{x \in \mathbb{R}^n : |x - a| < \delta\}$ を $a$ の **$\delta$ 近傍**（開球）という。$\mathbb{R}^2$ では境界を含まない半径 $\delta$ の開円板である。
- 部分集合 $U \subset \mathbb{R}^n$ のすべての点 $a \in U$ に対し、ある $\delta > 0$ が存在して $B_\delta(a) \subset U$ となるとき、$U$ を**開集合**という。
- 補集合 $F^c = \mathbb{R}^n \setminus F$ が開集合であるとき、$F$ を**閉集合**という。これは「$F$ 内の収束する任意の点列 $\{x^{(k)}\}$ の極限が必ず $F$ に属する」ことと同値である。
- ある $M > 0$ が存在してすべての $x \in K$ が $|x| \le M$ を満たすとき $K$ は**有界**であるという。有界かつ閉である集合を**有界閉集合**という。
:::

たとえば、開円板 $\{x^2 + y^2 < 1\}$ は開集合です（点 $(0.6, 0)$ は原点から距離 $0.6$ なので $\delta = 0.2$ の近傍がすっぽり内部に入ります）。閉円板 $\{x^2 + y^2 \le 1\}$ は境界を含むので有界閉集合です。一方、上半円の境界だけを含み下半円の境界を除いた集合は**開でも閉でもない**集合であり、「開でない $\Rightarrow$ 閉」とは限らない点に注意してください（第7節 図1）。

### 4.2 多変数の極限と連続

[▶ 前編 2:51 から見る](video:calculus_07_1@2:51)

:::definition 多変数の極限と連続（$\varepsilon$-$\delta$ 論法）
関数 $f: D \to \mathbb{R}$（$D \subset \mathbb{R}^n$ は点 $a$ のある近傍を含む、または $a$ の十分近くに点をもつとする）に対し、
1. **極限**：$\displaystyle\lim_{x \to a} f(x) = L$ であるとは、
   $$\forall \varepsilon > 0,\quad \exists \delta > 0 \quad \text{s.t.}\quad 0 < |x - a| < \delta \implies |f(x) - L| < \varepsilon$$
   が成り立つことをいう。
2. **連続**：$f$ が点 $a \in D$ で**連続**であるとは、$\displaystyle\lim_{x \to a} f(x) = f(a)$ が成り立つこと、すなわち任意の $\varepsilon > 0$ に対しある $\delta > 0$ が存在して $|x - a| < \delta \implies |f(x) - f(a)| < \varepsilon$ となることをいう。
:::

条件 $0 < |x - a| < \delta$ は「点 $a$ の周りの開球 $B_\delta(a) \setminus \{a\}$ の**すべての点**」を対象にするため、直線・放物線・うずまきなど**どんな経路で $a$ に近づいても同じ値 $L$ に収束すること**が要求されます。なお1変数と同様に、連続関数の和・差・積・商（分母 $\neq 0$）・合成は連続であり、多項式や分母が $0$ でない有理関数は連続です。

### 4.3 偏微分・方向微分・全微分

[▶ 中編 0:13 から見る](video:calculus_07_2@0:13)

:::definition 偏微分と方向微分
2変数関数 $f(x, y)$ の点 $(a, b)$ において、他方の変数を固定した1変数の微分
$$\frac{\partial f}{\partial x}(a, b) := \lim_{h \to 0} \frac{f(a + h, b) - f(a, b)}{h}, \qquad \frac{\partial f}{\partial y}(a, b) := \lim_{h \to 0} \frac{f(a, b + h) - f(a, b)}{h}$$
をそれぞれ $x$ および $y$ に関する**偏微分係数**といい（$f_x(a, b),\ f_y(a, b)$ とも書く）、点 $(a, b)$ を動かした関数を**偏導関数**という。一般の $n$ 変数でも $\frac{\partial f}{\partial x_i}(a)$ を同様に定める。

さらに、**長さ $1$ の単位ベクトル** $u \in \mathbb{R}^n$（$|u| = 1$）に対して
$$D_u f(a) := \lim_{t \to 0} \frac{f(a + tu) - f(a)}{t}$$
が存在するとき、これを $a$ における $u$ 方向の**方向微分**という。
:::

たとえば $f(x, y) = x^2 y + 3y$ なら、$y$ を定数とみて $\frac{\partial f}{\partial x} = 2xy$、$x$ を定数とみて $\frac{\partial f}{\partial y} = x^2 + 3$ です。方向微分 $D_u f(a)$ は、曲面を $u$ 方向の鉛直面で切った切り口曲線 $g(t) = f(a + tu)$ の $t = 0$ での傾きを表します。特に $u = (1, 0), (0, 1)$ の方向微分が偏微分に一致します。なお、方向微分はベクトルの長さによる定数倍のずれを防ぐため、必ず**単位ベクトル $|u| = 1$** で定義します。

しかし偏微分や方向微分は直線の切り口しか見ないため、連続性すら保証しません（第6節の反例1・2）。1変数の微分可能性 $f(a + h) = f(a) + f'(a)h + o(h)$ に立ち返って多変数の本当の微分を定めたものが**全微分**です（[▶ 中編 3:48 から見る](video:calculus_07_2@3:48)）。

:::definition 全微分可能・全微分・勾配ベクトル
関数 $f: U \to \mathbb{R}$（$U \subset \mathbb{R}^n$ は開集合）が点 $a \in U$ で**全微分可能**（totally differentiable）であるとは、ある $1 \times n$ 行列（線型写像）$Df(a)$ が存在して、$h \in \mathbb{R}^n$ に対し
$$f(a + h) = f(a) + Df(a)h + o(|h|), \qquad \text{すなわち} \qquad \lim_{h \to 0} \frac{f(a + h) - f(a) - Df(a)h}{|h|} = 0$$
が成り立つことをいう。2変数（$h = (h_1, h_2)$）では $Df(a)h = c_1 h_1 + c_2 h_2$ の形であり、次節で $c_1 = \frac{\partial f}{\partial x}(a),\ c_2 = \frac{\partial f}{\partial y}(a)$ となることを証明する。

線型部分 $Df(a)h$ を
$$df = \frac{\partial f}{\partial x}\,dx + \frac{\partial f}{\partial y}\,dy \qquad \left(\text{一般には } df = \sum_{i=1}^n \frac{\partial f}{\partial x_i}\,dx_i\right)$$
と書いて $f$ の**全微分**と呼ぶ。また偏微分を並べたベクトル
$$\nabla f(a) := \left(\frac{\partial f}{\partial x_1}(a),\, \dots,\, \frac{\partial f}{\partial x_n}(a)\right)$$
を $f$ の**勾配ベクトル**（gradient）という。
:::

1変数では増分をスカラー $h$ で割れましたが、多変数ではベクトル $h$ で割れないため、「誤差を距離 $|h|$ で割って $0$ に収束する」形で一次近似を定めています。幾何学的には、点 $a$ の周りの円板全体で**1枚の平面（接平面）が曲面にぴったり沿う**ことを意味します。

### 4.4 接平面とヤコビ行列

:::definition 接平面の方程式
[▶ 後編 4:16 から見る](video:calculus_07_3@4:16)

曲面 $z = f(x, y)$ が点 $(a, b)$ で全微分可能であるとき、その一次近似式が定める平面
$$z = f(a, b) + \frac{\partial f}{\partial x}(a, b)(x - a) + \frac{\partial f}{\partial y}(a, b)(y - b)$$
を点 $(a, b, f(a, b))$ における曲面の**接平面**という。式を $f_x(a,b)(x-a) + f_y(a,b)(y-b) - (z - f(a,b)) = 0$ と見れば、法線ベクトルは $\bigl(f_x(a,b),\ f_y(a,b),\ -1\bigr)$ である。
:::

さらに出力も多変数にした写像 $F: \mathbb{R}^n \to \mathbb{R}^m$ の全微分へ広げると、線型部分は行列になります（[▶ 後編 5:05 から見る](video:calculus_07_3@5:05)）。

:::definition ヤコビ行列とヤコビアン（列ベクトル規約）
写像 $F = (f_1, \dots, f_m)^\top : U \to \mathbb{R}^m$（$U \subset \mathbb{R}^n$）が点 $a \in U$ で**全微分可能**であるとは、ある $m \times n$ 行列 $J_F(a)$ が存在して
$$F(a + h) = F(a) + J_F(a)h + o(|h|) \qquad \left(\lim_{h \to 0}\frac{|F(a+h) - F(a) - J_F(a)h|}{|h|} = 0\right)$$
を満たすことをいう。このとき $J_F(a)$ の $(i, j)$ 成分は $\dfrac{\partial f_i}{\partial x_j}(a)$ であり、
$$J_F(a) = \begin{pmatrix} \dfrac{\partial f_1}{\partial x_1}(a) & \cdots & \dfrac{\partial f_1}{\partial x_n}(a) \\ \vdots & \ddots & \vdots \\ \dfrac{\partial f_m}{\partial x_1}(a) & \cdots & \dfrac{\partial f_m}{\partial x_n}(a) \end{pmatrix}$$
を $F$ の**ヤコビ行列**（Jacobian matrix）という。特に $m = n$ のときの行列式 $\det J_F(a)$ を**ヤコビアン**（Jacobian、$\dfrac{\partial(f_1, \dots, f_n)}{\partial(x_1, \dots, x_n)}$ とも書く）という。
:::

ヤコビ行列は[行列と線型写像](node:linear_algebra_matrix)の表現行列と同じ**列ベクトル規約**（$h \in \mathbb{R}^n$ を縦ベクトルとして左から $J_F$ を掛ける：行＝出力成分 $f_i$、列＝入力変数 $x_j$）で定義します。$m = 1$ のときヤコビ行列は $1 \times n$ の横ベクトル $\nabla f$ に帰着します。

## 5. 定理・公式

### 5.1 有界閉集合上の最大値・最小値の定理

:::theorem 最大値・最小値の定理（多変数版・主張）
[▶ 前編 1:22 から見る](video:calculus_07_1@1:22)

空でない有界閉集合 $K \subset \mathbb{R}^n$ 上で連続な関数 $f: K \to \mathbb{R}$ は、$K$ 上で最大値と最小値をとる。すなわち、ある $x_{\min}, x_{\max} \in K$ が存在してすべての $x \in K$ に対し
$$f(x_{\min}) \le f(x) \le f(x_{\max})$$
が成り立つ。
:::

1変数における有界閉区間 $[a, b]$ 上の最大値・最小値の定理（[連続関数の基本定理](node:continuous_function)）の自然な拡張です。証明の方針は、有界点列に[ボルツァーノ＝ワイエルシュトラスの定理](node:bolzano_weierstrass_cauchy)を第1座標、第2座標、…、第 $n$ 座標の順に適用して収束部分列を取り出し、閉集合性から極限が $K$ に属することを使うものです。本回では主張のみ押さえ、第09回（[極値・陰関数定理・ラグランジュ未定乗数法](node:extrema_lagrange)）で本格的に活用します。

### 5.2 全微分可能から導かれる基本性質

:::theorem 全微分可能 $\Rightarrow$ 連続・偏微分・方向微分は $\nabla f \cdot u$
[▶ 後編 0:05 から見る](video:calculus_07_3@0:05)

関数 $f: U \to \mathbb{R}$ が点 $a \in U$ で全微分可能（$f(a + h) = f(a) + Df(a)h + o(|h|)$）ならば、次がすべて成り立つ。
1. $f$ は点 $a$ で**連続**である。
2. すべての偏微分係数 $\frac{\partial f}{\partial x_i}(a)$ が存在し、$Df(a) = \nabla f(a) = \left(\frac{\partial f}{\partial x_1}(a), \dots, \frac{\partial f}{\partial x_n}(a)\right)$ である。
3. 任意の単位ベクトル $u \in \mathbb{R}^n$（$|u| = 1$）に対して方向微分が存在し、
   $$D_u f(a) = Df(a)u = \nabla f(a) \cdot u$$
   が成り立つ。
:::

この定理の対偶は非常に実用的です。**不連続な関数や、偏微分から作った $\nabla f(a) \cdot u$ と実際の方向微分が食い違う関数は、即座に「全微分不可能」と判定できます**。また性質 3 にコーシー＝シュワルツの不等式を適用すると、勾配ベクトル $\nabla f$ の幾何学的意味が得られます。

:::theorem 勾配ベクトル $\nabla f$ と最急上昇の向き
$f$ が点 $a$ で全微分可能かつ $\nabla f(a) \neq 0$ であるとき、任意の単位ベクトル $u$（$|u| = 1$）に対して
$$-|\nabla f(a)| \le D_u f(a) = \nabla f(a) \cdot u \le |\nabla f(a)|$$
が成り立つ。方向微分 $D_u f(a)$ は、$u = \dfrac{\nabla f(a)}{|\nabla f(a)|}$（$\nabla f(a)$ と同じ向き）のときに**最大値 $|\nabla f(a)|$** をとり、逆向き $-\dfrac{\nabla f(a)}{|\nabla f(a)|}$ で最小値 $-|\nabla f(a)|$ をとる。また $\nabla f(a)$ は点 $a$ を通る等高線（等位面）$f(x) = f(a)$ に直交する。
:::

### 5.3 全微分可能性の十分条件と包含関係

毎回定義の $o(|h|)$ を確かめる代わりに、実戦で最もよく使う十分条件が次の定理です（[▶ 後編 2:03 から見る](video:calculus_07_3@2:03)）。

:::theorem 偏導関数の連続性 $\Rightarrow$ 全微分可能（$C^1$ 十分条件）
関数 $f: U \to \mathbb{R}$ のすべての偏導関数 $\frac{\partial f}{\partial x_1}, \dots, \frac{\partial f}{\partial x_n}$ が点 $a \in U$ のある近傍で存在し、かつ**点 $a$ で連続**であるならば、$f$ は点 $a$ で全微分可能である。特に、$f$ が開集合 $U$ 上で $C^1$ 級（すべての偏導関数が $U$ 上で連続）ならば、$f$ は $U$ のすべての点で全微分可能である。
:::

ここで仮定として必要なのは「偏導関数が点 $a$ の近傍で存在し、点 $a$ で連続であること」だけで十分です（開集合全域での連続性までは要りません）。

:::warning 逆はすべて偽！—— 4段階の厳密な包含関係と反例の使い分け
次の4つの条件の間には、どれも逆が成り立たない厳密な包含関係があります（第7節 図4）。

$$C^1 \text{ 級} \;\subsetneq\; \text{全微分可能（}\Rightarrow\text{連続）} \;\subsetneq\; \text{全方向の方向微分が存在} \;\subsetneq\; \text{偏微分が存在}$$

各隙間には、本回で扱う具体的な反例が1つずつ対応します。

| 隙間（左には属さないが右には属する） | 代表的な反例（原点で $f(0,0)=0$） | 重要なポイント |
| :--- | :--- | :--- |
| 全微分可能だが $C^1$ でない | $(x^2+y^2)\sin\!\left(\dfrac{1}{\sqrt{x^2+y^2}}\right)$ | $Df(0,0)=0$ だが $f_x(x,0)$ が原点付近で激しく振動 |
| 全方向微分が存在するが全微分不可能 | $\dfrac{x^2 y}{x^4 + y^2}$ | すべての単位ベクトル $u=(a,b)$ で $D_u f$ が存在するのに $y=x^2$ で $1/2$ となり**不連続** |
| 偏微分は存在するが全方向微分は存在しない | $\dfrac{xy}{x^2 + y^2}$（不連続）、$\sqrt{|xy|}$（連続） | どちらも $f_x(0,0)=f_y(0,0)=0$ だが $u=(1/\sqrt{2}, 1/\sqrt{2})$ の方向微分が存在しない |

**特に混同しやすい注意**：$\dfrac{xy}{x^2+y^2}$ は $u=(1/\sqrt{2}, 1/\sqrt{2})$ 方向で $f(t/\sqrt{2}, t/\sqrt{2}) = 1/2$ となり差分商が $\frac{1}{2t} \to \pm\infty$ と発散するため、**「全方向の方向微分が存在するのに不連続」の例にはなりません**。その主張を示すには必ず $\dfrac{x^2 y}{x^4 + y^2}$ を使います。また $\sqrt{|xy|}$ は「連続かつ偏微分可能でも全微分不可能」の例です（第9節 問3）。
:::

## 6. 導出・証明

### 6.1 極限が存在する例と、経路依存の2つの反例

:::proof 例：$\displaystyle\lim_{(x,y)\to(0,0)}\frac{x^2 y^2}{x^2 + y^2} = 0$（$\varepsilon$-$\delta$ 論法）
[▶ 前編 4:01 から見る](video:calculus_07_1@4:01)

**方針（下書き）**：分母の $x^2 + y^2$ を約分するため、分子 $x^2 y^2$ を $x^2 + y^2$ で上から押さえる。非負の2数 $x^2, y^2$ に相加・相乗平均の不等式（あるいは $(x^2 - y^2)^2 \ge 0$ の変形）を用いると $x^2 + y^2 \ge 2|xy|$、両辺を2乗して $4$ で割ると $x^2 y^2 \le \frac{1}{4}(x^2 + y^2)^2$ を得る。よって $(x, y) \neq (0, 0)$ で
$$0 \le \frac{x^2 y^2}{x^2 + y^2} \le \frac{x^2 + y^2}{4}$$
となり、原点からの距離の2乗 $r^2 = x^2 + y^2$ だけで上から押さえられる。$\frac{\delta^2}{4} = \varepsilon$ より $\delta = 2\sqrt{\varepsilon}$ を選べばよい。

**清書**：任意の $\varepsilon > 0$ に対して $\delta := 2\sqrt{\varepsilon} > 0$ とおく。$0 < \sqrt{x^2 + y^2} < \delta$ を満たすすべての $(x, y)$ に対し、
$$\left|\frac{x^2 y^2}{x^2 + y^2} - 0\right| = \frac{x^2 y^2}{x^2 + y^2} \le \frac{(x^2 + y^2)^2 / 4}{x^2 + y^2} = \frac{x^2 + y^2}{4} < \frac{\delta^2}{4} = \varepsilon$$
よって $\displaystyle\lim_{(x,y)\to(0,0)}\frac{x^2 y^2}{x^2 + y^2} = 0$ である。

（数値検算：$\varepsilon = 0.01$ なら $\delta = 2 \times 0.1 = 0.2$。円板内の点 $(0.1, 0.1)$ は原点からの距離 $\sqrt{0.02} \approx 0.141 < 0.2$ で、$f(0.1, 0.1) = \frac{0.0001}{0.02} = 0.005 < 0.01$ を確かに満たす。）∎
:::

:::proof 反例1：$f(x, y) = \dfrac{xy}{x^2 + y^2}$（$f(0,0)=0$）の性質
[▶ 前編 5:13 から見る](video:calculus_07_1@5:13) / [▶ 中編 1:18 から見る](video:calculus_07_2@1:18)

1. **経路依存・不連続**：傾き $m$ の直線 $y = mx$（$x \neq 0$）に沿って近づくと
   $$f(x, mx) = \frac{m x^2}{(1 + m^2) x^2} = \frac{m}{1 + m^2}$$
   となり、$m = 1$ で $\frac{1}{2}$、$m = -1$ で $-\frac{1}{2}$、$m = 0$ で $0$ と経路ごとに値が異なる（極座標 $x = r\cos\theta,\ y = r\sin\theta$ では $f = \frac{1}{2}\sin 2\theta$ となり $r$ が消える）。よって原点で極限は存在せず不連続。
2. **両偏微分は存在**：$x$ 軸上では $f(h, 0) = 0$ なので $\frac{\partial f}{\partial x}(0, 0) = \lim_{h \to 0}\frac{0 - 0}{h} = 0$。同様に $y$ 軸上では $f(0, h) = 0$ なので $\frac{\partial f}{\partial y}(0, 0) = 0$。
3. **$(1, 1)$ 方向の方向微分は存在しない**：単位ベクトル $u = \left(\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}\right)$ に対して $t \neq 0$ のとき $f(t/\sqrt{2}, t/\sqrt{2}) = \frac{1}{2}$ だから、
   $$\frac{f(t/\sqrt{2},\, t/\sqrt{2}) - f(0, 0)}{t} = \frac{1/2 - 0}{t} = \frac{1}{2t} \xrightarrow{t \to \pm 0} \pm\infty$$
   となり極限が存在しない。∎
:::

:::proof 反例2：$f(x, y) = \dfrac{x^2 y}{x^4 + y^2}$（$f(0,0)=0$）の性質
[▶ 前編 6:36 から見る](video:calculus_07_1@6:36) / [▶ 中編 2:31 から見る](video:calculus_07_2@2:31)

1. **すべての直線で極限 $0$ なのに不連続**：$x$ 軸（$y=0$）および $y$ 軸（$x=0$）上では恒等的に $f = 0$。傾き $m \neq 0$ の直線 $y = mx$ に沿うと
   $$f(x, mx) = \frac{m x^3}{x^4 + m^2 x^2} = \frac{m x}{x^2 + m^2} \xrightarrow{x \to 0} 0$$
   と、あらゆる直線で $0$ に収束する。しかし放物線 $y = x^2$（$x \neq 0$）に沿うと
   $$f(x, x^2) = \frac{x^4}{x^4 + x^4} = \frac{1}{2} \neq 0$$
   となるため、原点で極限は存在せず**不連続**である。
2. **すべての単位ベクトル $u = (a, b)$（$a^2 + b^2 = 1$）で方向微分が存在**：
   - $b = 0$（すなわち $u = (\pm 1, 0)$）のとき：$f(\pm t, 0) = 0$ なので $D_{(\pm 1, 0)}f(0, 0) = 0$。
   - $b \neq 0$ のとき：$t \neq 0$ で
     $$\frac{f(ta, tb) - f(0, 0)}{t} = \frac{t^3 a^2 b}{t(t^4 a^4 + t^2 b^2)} = \frac{a^2 b}{t^2 a^4 + b^2} \xrightarrow{t \to 0} \frac{a^2 b}{b^2} = \frac{a^2}{b}$$
   したがって 360° すべての方向で方向微分が有限値として存在する（たとえば $u = (1/\sqrt{2}, 1/\sqrt{2})$ では $D_u f(0,0) = 1/\sqrt{2} \approx 0.7071$。$t = 0.01$ で検算しても $\frac{1/(2\sqrt{2})}{0.500025} \approx 0.70707$ となる）。∎
:::

### 6.2 全微分可能 $\Rightarrow$ 連続・偏微分・$D_u f = \nabla f \cdot u$ の証明

:::proof 定理 5.2 の証明
$f(a + h) = f(a) + Df(a)h + r(h)$（ただし $\lim_{h \to 0} \frac{r(h)}{|h|} = 0$）とおく。

1. **連続性**：$Df(a)h = \sum_{i=1}^n c_i h_i$ は $|Df(a)h| \le |c|\,|h| \to 0$（$h \to 0$、コーシー＝シュワルツの不等式）であり、$|r(h)| = \frac{|r(h)|}{|h|}|h| \to 0$ であるから、$\lim_{h \to 0} f(a + h) = f(a)$。
2. **方向微分と偏微分**：任意の単位ベクトル $u$（$|u| = 1$）と $t \neq 0$ に対して $h = tu$ を代入すると $|h| = |t|$ であり、
   $$\frac{f(a + tu) - f(a)}{t} = \frac{Df(a)(tu) + r(tu)}{t} = Df(a)u + \frac{r(tu)}{t}$$
   ここで $\left|\frac{r(tu)}{t}\right| = \frac{|r(tu)|}{|tu|} \xrightarrow{t \to 0} 0$ なので、$D_u f(a) = Df(a)u$ が存在する。特に $u$ として標準基底ベクトル $e_i$ をとれば $c_i = Df(a)e_i = \frac{\partial f}{\partial x_i}(a)$ と確定し、$Df(a) = \nabla f(a)$、ゆえに $D_u f(a) = \nabla f(a) \cdot u$ である。∎
:::

### 6.3 偏導関数の連続性 $\Rightarrow$ 全微分可能の証明

:::proof 定理 5.3 の証明（2変数版、$n$ 変数でも同様）
点 $(a, b)$ の近傍で $f_x, f_y$ が存在し、$(a, b)$ で連続とする。十分小さい $(h, k) \neq (0, 0)$ に対し、斜めの増分を「$x$ 方向」「$y$ 方向」の L 字の 2 段に分ける。
$$f(a + h, b + k) - f(a, b) = \bigl[f(a + h, b + k) - f(a, b + k)\bigr] + \bigl[f(a, b + k) - f(a, b)\bigr]$$
- 第1段は $y = b + k$ を固定した1変数関数とみて[平均値の定理](node:mean_value_theorem)を適用すると、ある $\theta_1 \in (0, 1)$ が存在して $f_x(a + \theta_1 h,\, b + k)\,h$ となる。
- 第2段は $x = a$ を固定して平均値の定理を適用すると、ある $\theta_2 \in (0, 1)$ が存在して $f_y(a,\, b + \theta_2 k)\,k$ となる。

そこで誤差項 $r(h, k) := f(a + h, b + k) - f(a, b) - f_x(a, b)\,h - f_y(a, b)\,k$ を整理すると、
$$r(h, k) = \underbrace{\bigl[f_x(a + \theta_1 h, b + k) - f_x(a, b)\bigr]}_{\Delta_1} h + \underbrace{\bigl[f_y(a, b + \theta_2 k) - f_y(a, b)\bigr]}_{\Delta_2} k$$
となる。$|h| \le \sqrt{h^2 + k^2}$ および $|k| \le \sqrt{h^2 + k^2}$ を用いれば
$$\frac{|r(h, k)|}{\sqrt{h^2 + k^2}} \le |\Delta_1|\frac{|h|}{\sqrt{h^2 + k^2}} + |\Delta_2|\frac{|k|}{\sqrt{h^2 + k^2}} \le |\Delta_1| + |\Delta_2|$$
$(h, k) \to (0, 0)$ のとき $(a + \theta_1 h, b + k) \to (a, b)$ かつ $(a, b + \theta_2 k) \to (a, b)$ なので、$f_x, f_y$ の $(a, b)$ における連続性から $|\Delta_1| \to 0,\ |\Delta_2| \to 0$。ゆえに $r(h, k) = o(\sqrt{h^2 + k^2})$ となり、$f$ は $(a, b)$ で全微分可能である。

（具体例での確認：$f(x, y) = x^2 y$ は $C^1$ 級で点 $(1, 2)$ における $\nabla f(1, 2) = (4, 1)$。展開すると $f(1+h, 2+k) - 2 - (4h + k) = (1 + 2h + h^2)(2 + k) - 2 - 4h - k = 2h^2 + 2hk + h^2 k$ となり、2次以上の項のみが残るため $\sqrt{h^2 + k^2}$ で割ると確かに $0$ へ収束する。）∎
:::

### 6.4 反例：全微分可能だが $C^1$ でない関数

:::proof $f(x, y) = (x^2 + y^2)\sin\!\left(\dfrac{1}{\sqrt{x^2 + y^2}}\right)$（$f(0,0)=0$）の性質
[▶ 後編 3:17 から見る](video:calculus_07_3@3:17)

1変数の反例 $x^2 \sin(1/x)$（[平均値の定理とロピタルの定理](node:mean_value_theorem)の回）の2変数版である。$\rho = \sqrt{x^2 + y^2}$ とおく。

1. **原点で全微分可能**：$(x, y) \neq (0, 0)$ に対し $|\sin(1/\rho)| \le 1$ より $|f(x, y)| \le \rho^2$。したがって
   $$\frac{|f(x, y) - f(0, 0) - 0|}{\rho} = \frac{|f(x, y)|}{\rho} \le \rho \xrightarrow{(x,y)\to(0,0)} 0$$
   よって $Df(0, 0) = (0, 0)$ として原点で全微分可能である（特に $f_x(0, 0) = f_y(0, 0) = 0$）。
2. **$C^1$ 級ではない**：$(x, y) \neq (0, 0)$ で $x$ 偏微分すると、積の微分と合成関数の微分より
   $$\frac{\partial f}{\partial x}(x, y) = 2x\sin\frac{1}{\rho} - \frac{x}{\rho}\cos\frac{1}{\rho}$$
   特に $x$ 軸上（$y = 0,\ x \neq 0$）では $\rho = |x|$ なので
   $$\frac{\partial f}{\partial x}(x, 0) = 2x\sin\frac{1}{|x|} - \frac{x}{|x|}\cos\frac{1}{|x|}$$
   $x \to +0$ のとき第1項は $0$ へ行くが、第2項 $-\cos(1/x)$ は $-1$ と $1$ の間を激しく振動し極限が存在しない。したがって $\frac{\partial f}{\partial x}$ は原点で不連続であり、$f$ は $C^1$ 級ではない。∎
:::

## 7. 図解・グラフ

:::figure{src="figures/open_closed_sets.svg" alt="開円板・閉円板・開でも閉でもない集合の 3 パターンの比較図"}
**図1** $\mathbb{R}^2$ の開集合・閉集合の例。左の開円板 $x^2 + y^2 < 1$ では任意の内点（例：$(0.6, 0)$）の周りに近傍 $B_{0.2}(0.6, 0)$ がすっぽり入る。中央の閉円板 $x^2 + y^2 \le 1$ は境界を含み、内部の収束点列の極限も必ず集合内に留まる。右は上半円の境界のみ含む集合で、開でも閉でもない。
:::

:::figure{src="figures/path_counterexamples.svg" alt="経路依存の 2 つの反例 xy/(x^2+y^2) と x^2 y/(x^4+y^2) の 3D 曲面グラフ"}
**図2** 左は反例1 $f(x,y) = \frac{xy}{x^2+y^2}$。直線 $y=x$（高さ $1/2$）、$y=-x$（高さ $-1/2$）、$y=0$（高さ $0$）が異なる高さのまま原点へぶつかる。右は反例2 $f(x,y) = \frac{x^2 y}{x^4+y^2}$。すべての直線（例：$y=x$）では高さ $0$ に落ちるのに、放物線 $y=x^2$ に沿って高さ $1/2$ の細い尾根が原点まで伸びている。
:::

:::figure{src="figures/tangent_plane.svg" alt="放物面 z = x^2 + y^2 の点 (1, 2, 5) における接平面と等高線・勾配ベクトルの図"}
**図3** 左は放物面 $z = x^2 + y^2$ と点 $(1, 2, 5)$ における接平面 $z = 2x + 4y - 5$。右は等高線図。勾配ベクトル $\nabla f(1, 2) = (2, 4)$ は等高線 $x^2 + y^2 = 5$ に直交して最急上昇の向きを指し、単位ベクトル $u = (3/5, 4/5)$ がそれに近い向きであることが見て取れる。
:::

:::figure{src="figures/differentiability_hierarchy.svg" alt="C^1 級・全微分可能・全方向微分が存在・偏微分が存在の 4 段階の包含関係図"}
**図4** 多変数関数の微分可能性の4段階の包含関係と、各隙間を埋める反例の対応。$\frac{xy}{x^2+y^2}$ と $\sqrt{|xy|}$ は「全方向微分が存在」の外側にあり、$\frac{x^2 y}{x^4+y^2}$ が「全方向微分が存在するが不連続（全微分不可能）」の位置に入る。
:::

## 8. 応用例

### 8.1 一次近似・方向微分・接平面の計算

:::example 例1：$f(x, y) = x^2 + y^2$ の点 $(1, 2)$ における一次近似・方向微分・接平面
[▶ 中編 4:53 から見る](video:calculus_07_2@4:53) / [▶ 後編 1:09 から見る](video:calculus_07_3@1:09) / [▶ 後編 4:16 から見る](video:calculus_07_3@4:16)

$f(x, y) = x^2 + y^2$ は多項式なので $C^1$ 級であり、全微分可能である。点 $a = (1, 2)$ で $f(1, 2) = 5$、$\nabla f(x, y) = (2x, 2y)$ より $\nabla f(1, 2) = (2, 4)$。

1. **一次近似と誤差**：$f(1 + h_1, 2 + h_2) = 5 + (2h_1 + 4h_2) + (h_1^2 + h_2^2)$。誤差項 $r(h) = h_1^2 + h_2^2 = |h|^2$ は $|r(h)|/|h| = |h| \to 0$。たとえば $h = (0.01, 0.02)$ では一次近似の増分 $2(0.01) + 4(0.02) = 0.10$、誤差 $0.0001 + 0.0004 = 0.0005$ で、真の増分 $0.1005$ を正確に捉える。
2. **方向微分と最急上昇**：単位ベクトル $u = \left(\frac{3}{5}, \frac{4}{5}\right)$（$|u| = 1$）方向の方向微分は
   $$D_u f(1, 2) = \nabla f(1, 2) \cdot u = 2\cdot\frac{3}{5} + 4\cdot\frac{4}{5} = \frac{22}{5} = 4.4$$
   定義の極限で検算しても $f(1 + \frac{3}{5}t, 2 + \frac{4}{5}t) - 5 = \frac{22}{5}t + t^2$ を $t$ で割って $t \to 0$ で $\frac{22}{5}$ と一致する。また最大の傾きは $\nabla f(1, 2) = (2, 4)$ の向きで $|\nabla f(1, 2)| = \sqrt{2^2 + 4^2} = 2\sqrt{5} \approx 4.472$（$u = (3/5, 4/5)$ は $(2, 4)$ の向きに近いため $4.4$ が最大値 $4.472$ に肉薄している）。
3. **接平面**：
   $$z = 5 + 2(x - 1) + 4(y - 2) = 2x + 4y - 5$$
   法線ベクトルは $(2, 4, -1)$ である（図3）。
:::

### 8.2 ヤコビ行列とヤコビアンの計算・他分野への応用

:::example 例2：極座標変換 $F(r, \theta) = (r\cos\theta,\, r\sin\theta)$ のヤコビ行列とヤコビアン
[▶ 後編 5:05 から見る](video:calculus_07_3@5:05)

$x = r\cos\theta,\ y = r\sin\theta$ を $(r, \theta)$ で偏微分し、1行目に $x$ の勾配、2行目に $y$ の勾配を並べると
$$J_F(r, \theta) = \begin{pmatrix} \dfrac{\partial x}{\partial r} & \dfrac{\partial x}{\partial \theta} \\[8pt] \dfrac{\partial y}{\partial r} & \dfrac{\partial y}{\partial \theta} \end{pmatrix} = \begin{pmatrix} \cos\theta & -r\sin\theta \\ \sin\theta & r\cos\theta \end{pmatrix}$$
ヤコビアン（行列式）は
$$\det J_F(r, \theta) = r\cos^2\theta - (-r\sin^2\theta) = r(\cos^2\theta + \sin^2\theta) = r$$
である。この $r$ は極座標の微小長方形 $dr\,d\theta$ が $(x, y)$ 平面で面積 $r\,dr\,d\theta$ に拡大される倍率を表しており、第11回（[重積分の変数変換](node:change_of_variables)）でガウス積分などの計算の要になる。
:::

他分野でも本回の概念は直結します（補足）。
- **3次元球座標のヤコビアン**：$F(r, \theta, \phi) = (r\sin\theta\cos\phi,\ r\sin\theta\sin\phi,\ r\cos\theta)$ のヤコビ行列式は $\det J_F = r^2\sin\theta$ となり、電磁気学や量子力学の3重積分で体積要素 $r^2\sin\theta\,dr\,d\theta\,d\phi$ として使われます。
- **最適化・機械学習（勾配降下法）**：定理 5.2 より $-\nabla f(a)$ が関数値を最も急に減らす方向であるため、損失関数 $L(w)$ を最小化する際に $w \leftarrow w - \eta\,\nabla L(w)$ と更新する勾配降下法が正当化されます。

### 8.3 Python（sympy）で勾配・方向微分・接平面・ヤコビ行列を確かめる

:::code{lang="python" title="Python（sympy）で勾配・方向微分・接平面・ヤコビ行列を計算する"}
```python
import sympy as sp

x, y, r, th = sp.symbols("x y r theta", real=True)

# 1. 勾配・方向微分・接平面（f = x^2 + y^2, 点 (1, 2)）
f = x**2 + y**2
grad = sp.Matrix([sp.diff(f, x), sp.diff(f, y)])
grad_at = grad.subs({x: 1, y: 2})
u = sp.Matrix([sp.Rational(3, 5), sp.Rational(4, 5)])
tan_plane = f.subs({x: 1, y: 2}) + grad_at[0] * (x - 1) + grad_at[1] * (y - 2)
print("∇f(1, 2)  =", list(grad_at), " |∇f| =", sp.simplify(grad_at.norm()))
print("D_u f     =", grad_at.dot(u))
print("接平面 z  =", sp.expand(tan_plane))

# 2. 極座標のヤコビ行列とヤコビアン
F = sp.Matrix([r * sp.cos(th), r * sp.sin(th)])
J = F.jacobian([r, th])
print("det J     =", sp.simplify(J.det()))
```
:::

これを実行すると、`∇f(1, 2) = [2, 4]  |∇f| = 2*sqrt(5)`、`D_u f = 22/5`、`接平面 z = 2*x + 4*y - 5`、`det J = r` が出力されます。

## 9. 演習問題と解答

まず自分で解いてから、「解答を見る」を開いてください。問1〜問3 は講義の確認問題です（出題：[▶ 後編 6:01 から見る](video:calculus_07_3@6:01)、問1・問2の解答：[▶ 後編 6:46](video:calculus_07_3@6:46)、問3の解答：[▶ 後編 7:40](video:calculus_07_3@7:40)）。問4〜問7 は理解を深めるための追加問題です。

:::exercise{id="q1"} 問1（講義の確認問題1：極座標による極限の証明）
極座標 $x = r\cos\theta,\ y = r\sin\theta$ を用いて、
$$\lim_{(x,y)\to(0,0)} \frac{x^2 y}{x^2 + y^2} = 0$$
を示せ。

:::solution
**答え：極限は $0$。**

$(x, y) \neq (0, 0)$ に対し $x = r\cos\theta,\ y = r\sin\theta$（$r = \sqrt{x^2 + y^2} > 0$）とおくと、
$$\frac{x^2 y}{x^2 + y^2} = \frac{r^3 \cos^2\theta\,\sin\theta}{r^2} = r\cos^2\theta\,\sin\theta$$
$|\cos\theta| \le 1,\ |\sin\theta| \le 1$ だから、角度 $\theta$ によらず
$$\left|\frac{x^2 y}{x^2 + y^2} - 0\right| = r\cos^2\theta\,|\sin\theta| \le r$$
が成り立つ。$(x, y) \to (0, 0) \iff r \to +0$ なので、任意の $\varepsilon > 0$ に対し $\delta := \varepsilon$ と選べば $0 < r < \delta \implies \left|\frac{x^2 y}{x^2 + y^2}\right| \le r < \varepsilon$。よって極限は $0$ である。
:::
:::

:::exercise{id="q2"} 問2（講義の確認問題2：全微分と接平面）
$f(x, y) = x^2 y + e^{xy}$ の点 $(1, 0)$ における全微分 $df$ と接平面の方程式を求めよ。

:::solution
**答え：全微分 $df = 2\,dy$、接平面 $z = 1 + 2y$。**

$f$ は多項式と指数関数の合成なので $C^1$ 級であり、点 $(1, 0)$ で全微分可能である。値と偏導関数を計算すると
$$f(1, 0) = 0 + e^0 = 1$$
$$\frac{\partial f}{\partial x}(x, y) = 2xy + y e^{xy} \implies \frac{\partial f}{\partial x}(1, 0) = 0$$
$$\frac{\partial f}{\partial y}(x, y) = x^2 + x e^{xy} \implies \frac{\partial f}{\partial y}(1, 0) = 1 + 1 = 2$$
よって全微分は $df = 0\cdot dx + 2\cdot dy = 2\,dy$、接平面の方程式は
$$z = 1 + 0\cdot(x - 1) + 2(y - 0) = 1 + 2y$$
である（$x$ 方向の傾きが $0$ のため、$x$ 軸に平行な平面になる。$e^{xy}$ を $y$ で偏微分するときの係数 $x$ を落とさないのがポイント）。
:::
:::

:::exercise{id="q3"} 問3（講義の確認問題3：偏微分可能だが全微分不可能）
$f(x, y) = \sqrt{|xy|}$ は原点 $(0, 0)$ で連続かつ偏微分可能であるが、全微分可能でないことを示せ。

:::solution
**答え：両偏微分は $0$ で存在するが、$h = (t, t)$ に沿って $o(|h|)$ の条件が破れるため全微分不可能。**

1. **連続性**：$|xy| \le \frac{x^2 + y^2}{2}$ より $0 \le \sqrt{|xy|} \le \frac{\sqrt{x^2 + y^2}}{\sqrt{2}} \to 0 = f(0, 0)$ なので原点で連続である。
2. **偏微分の存在**：$x$ 軸上では $f(h, 0) = 0$ なので $\frac{\partial f}{\partial x}(0, 0) = \lim_{h \to 0}\frac{0 - 0}{h} = 0$。同様に $y$ 軸上でも $f(0, h) = 0$ なので $\frac{\partial f}{\partial y}(0, 0) = 0$。
3. **全微分不可能（背理法）**：もし原点で全微分可能なら、定理 5.2 より $Df(0, 0) = (f_x(0,0), f_y(0,0)) = (0, 0)$ でなければならない。したがって
   $$\lim_{(h_1, h_2)\to(0,0)} \frac{f(h_1, h_2) - f(0, 0) - 0}{\sqrt{h_1^2 + h_2^2}} = 0$$
   が成り立つはずである。ところが $h = (t, t)$（$t \neq 0$）に沿って $t \to 0$ とすると、
   $$\frac{f(t, t)}{\sqrt{t^2 + t^2}} = \frac{|t|}{\sqrt{2}\,|t|} = \frac{1}{\sqrt{2}} \neq 0$$
   となり矛盾する。よって $f$ は原点で全微分可能ではない。
:::
:::

:::exercise{id="q4"} 問4（経路依存の極限）
$\displaystyle\lim_{(x,y)\to(0,0)} \frac{x^3 y}{x^6 + y^2}$ が存在しないことを示せ。

:::solution
**答え：極限は存在しない。**

まず $x$ 軸（$y = 0$）・$y$ 軸（$x = 0$）上では常に $0$、また傾き $m \neq 0$ の直線 $y = mx$ に沿っても
$$\frac{x^3(mx)}{x^6 + m^2 x^2} = \frac{m x^2}{x^4 + m^2} \xrightarrow{x \to 0} 0$$
となり、すべての直線経路では $0$ に収束する。しかし分母の次数を揃える曲線 $y = x^3$（$x \neq 0$）に沿って近づくと
$$\frac{x^3 \cdot x^3}{x^6 + (x^3)^2} = \frac{x^6}{2x^6} = \frac{1}{2} \neq 0$$
となり、経路によって極限値が異なるため極限は存在しない。
:::
:::

:::exercise{id="q5"} 問5（勾配・方向微分・最急上昇）
$f(x, y) = e^x \sin y$ の点 $a = \left(0, \dfrac{\pi}{4}\right)$ について、(1) 勾配ベクトル $\nabla f(a)$、(2) 単位ベクトル $u = \left(-\dfrac{3}{5}, \dfrac{4}{5}\right)$ 方向の方向微分 $D_u f(a)$、(3) 方向微分が最大となる単位ベクトルと最大値を求めよ。

:::solution
**答え：(1) $\nabla f(0, \frac{\pi}{4}) = \left(\dfrac{\sqrt{2}}{2},\, \dfrac{\sqrt{2}}{2}\right)$、(2) $\dfrac{\sqrt{2}}{10} \approx 0.141$、(3) 向き $\left(\dfrac{1}{\sqrt{2}}, \dfrac{1}{\sqrt{2}}\right)$、最大値 $1$。**

$f$ は $C^1$ 級なので全微分可能であり、$f_x = e^x \sin y,\ f_y = e^x \cos y$。
1. 点 $(0, \frac{\pi}{4})$ を代入すると $e^0 = 1,\ \sin\frac{\pi}{4} = \cos\frac{\pi}{4} = \frac{\sqrt{2}}{2}$ より
   $$\nabla f\!\left(0, \frac{\pi}{4}\right) = \left(\frac{\sqrt{2}}{2},\, \frac{\sqrt{2}}{2}\right)$$
2. 定理 5.2 より
   $$D_u f\!\left(0, \frac{\pi}{4}\right) = \frac{\sqrt{2}}{2}\left(-\frac{3}{5}\right) + \frac{\sqrt{2}}{2}\left(\frac{4}{5}\right) = \frac{\sqrt{2}}{10} \approx 0.141$$
3. 最大値は $|\nabla f(0, \frac{\pi}{4})| = \sqrt{\frac{1}{2} + \frac{1}{2}} = 1$ であり、その向きは単位ベクトル $\frac{\nabla f}{|\nabla f|} = \left(\frac{1}{\sqrt{2}}, \frac{1}{\sqrt{2}}\right)$ である。
:::
:::

:::exercise{id="q6"} 問6（全微分による一次近似の数値見積もり）
$f(x, y) = \sqrt{x^2 + y^2}$ の点 $(3, 4)$ における全微分を用いて、$\sqrt{3.02^2 + 3.97^2}$ の一次近似値を求めよ。

:::solution
**答え：近似値 $4.988$（真の値 $\approx 4.988116$、誤差約 $1.16 \times 10^{-4}$）。**

$(x, y) \neq (0, 0)$ で $f$ は $C^1$ 級であり、$f_x = \frac{x}{\sqrt{x^2 + y^2}},\ f_y = \frac{y}{\sqrt{x^2 + y^2}}$。点 $(3, 4)$ では $f(3, 4) = 5$、$f_x(3, 4) = \frac{3}{5} = 0.6$、$f_y(3, 4) = \frac{4}{5} = 0.8$。

$h_1 = 0.02,\ h_2 = -0.03$ として一次近似すると
$$\sqrt{3.02^2 + 3.97^2} \approx 5 + 0.6 \times 0.02 + 0.8 \times (-0.03) = 5 + 0.012 - 0.024 = 4.988$$
実際の値は $\sqrt{9.1204 + 15.7609} = \sqrt{24.8813} \approx 4.988116$ であり、誤差は約 $1.16 \times 10^{-4}$ と非常に小さい。
:::
:::

:::exercise{id="q7"} 問7（ヤコビ行列とヤコビアン）
写像 $F(u, v) = (u^2 - v^2,\, 2uv)$ のヤコビ行列 $J_F(u, v)$ とヤコビアン $\det J_F(u, v)$ を求め、点 $(u, v) = (1, 2)$ におけるヤコビアンの値を答えよ。

:::solution
**答え：$J_F(u, v) = \begin{pmatrix} 2u & -2v \\ 2v & 2u \end{pmatrix}$、$\det J_F(u, v) = 4(u^2 + v^2)$、点 $(1, 2)$ で $20$。**

$f_1(u, v) = u^2 - v^2,\ f_2(u, v) = 2uv$ を列ベクトル規約で偏微分すると
$$J_F(u, v) = \begin{pmatrix} \dfrac{\partial f_1}{\partial u} & \dfrac{\partial f_1}{\partial v} \\[8pt] \dfrac{\partial f_2}{\partial u} & \dfrac{\partial f_2}{\partial v} \end{pmatrix} = \begin{pmatrix} 2u & -2v \\ 2v & 2u \end{pmatrix}$$
行列式を計算すると $\det J_F(u, v) = (2u)(2u) - (-2v)(2v) = 4(u^2 + v^2)$。$(u, v) = (1, 2)$ を代入して $4(1 + 4) = 20$ となる。
:::
:::

## 10. 関連する知識ノード

- 前提：[ε-δ 論法と極限](node:epsilon_delta) / [ボルツァーノ＝ワイエルシュトラスの定理とコーシー列](node:bolzano_weierstrass_cauchy) / [連続関数の基本定理](node:continuous_function) — 多変数の極限・連続と有界閉集合上の最大値の定理の 1 変数版。
- 前提：[平均値の定理とロピタルの定理](node:mean_value_theorem) — $C^1 \Rightarrow$ 全微分可能の証明と 1 変数反例 $x^2 \sin(1/x)$。
- 前提：[テイラー展開とマクローリン展開](text:calc_03_taylor) — ランダウの記号 $o(|h|)$ の扱い。
- 前提：[行列と線型写像](node:linear_algebra_matrix) — ヤコビ行列の列ベクトル規約と行列式。線型代数の教材：[行列と線形写像](text:la_03_matrix_linear_map)・[行列式](text:la_09_determinant)。
- この回：[多変数の極限・偏微分・全微分](node:total_differential)
- 次の回：[連鎖律・高次偏微分・多変数テイラー](node:chain_rule_taylor)（第08回） — 合成写像のヤコビ行列の積と、偏微分の順序交換（ペアノの反例）。
- 発展：[極値・陰関数定理・ラグランジュ未定乗数法](node:extrema_lagrange)（第09回） — 有界閉集合上の最大値の定理と $\nabla f = 0$・接平面の応用。
- 発展：[重積分の変数変換](node:change_of_variables)（第11回） — 本回で求めたヤコビアン $\det J_F = r$ を使ってガウス積分や重積分を計算する。
- 関連：[ベクトル解析](node:vector_analysis) — 勾配 $\nabla f$ が発散・回転と並ぶ基本演算子になる。

:::note 第07回のまとめ
[▶ 後編 8:22 から見る](video:calculus_07_3@8:22)

- $\mathbb{R}^n$ のユークリッド距離から $\delta$ 近傍・開集合・閉集合・有界閉集合を定め、$\varepsilon$-$\delta$ 論法で経路によらない多変数の極限・連続を定義した。
- 偏微分や全方向の方向微分が存在しても不連続になり得る（$\frac{xy}{x^2+y^2}$、$\frac{x^2 y}{x^4+y^2}$）。真の微分可能性は1枚の平面で一次近似する**全微分** $f(a+h)=f(a)+Df(a)h+o(|h|)$ である。
- $C^1 \subsetneq \text{全微分可能（}\Rightarrow\text{連続・}D_u f = \nabla f\cdot u\text{）} \subsetneq \text{全方向微分} \subsetneq \text{偏微分}$ の各隙間を反例で押さえ、接平面とヤコビ行列（列ベクトル規約、極座標で $\det J = r$）へつなげた。
:::
