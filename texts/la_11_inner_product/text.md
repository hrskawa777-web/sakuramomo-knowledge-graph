これまでのベクトル空間では「和とスカラー倍」だけを扱い、ベクトルの**長さ**や2本のベクトルの**角度（垂直さ）**は定義していませんでした。抽象的な実ベクトル空間に**内積**という構造を入れると、数ベクトル $\mathbb{R}^n$ だけでなく多項式や関数の空間にも「長さ」「距離」「直交」という幾何学が入り、斜めの基底を直角に直す**グラム＝シュミットの直交化**、部分空間の中で最も近い点を求める**直交射影（最良近似）**、さらには解をもたない連立一次方程式から最良の近似解を取り出す**最小二乗法**までが一本の筋道でつながります。

このテキストは講義動画（前編 11a・後編 11b）の内容を、動画を見なくても独立して通読できるように組み直したものです。各節や証明の頭にある「▶」から、動画の対応する場面へ直接移動できます。なお、本章ではすべて**実数体 $\mathbb{R}$ 上のベクトル空間**に限って扱います（複素数体 $\mathbb{C}$ 上の内積は第12回で一言触れます）。

## 1. 学習目的

この章を終えたとき、次のことができるようになるのが目標です。

1. 実内積の3公理（対称性・線形性・正値性）を述べ、$\mathbb{R}^n$ の標準内積・重み付き内積・多項式空間の積分内積が公理を満たすことを確かめられる。
2. 内積から定まるノルムについて、**コーシー＝シュワルツの不等式**（等号成立条件を含む）と**三角不等式**を証明し、一般の内積空間で角度 $\theta$ を定義できる。
3. 「$0$ でない互いに直交するベクトルは一次独立である」ことを証明し、逆は成り立たないことを反例で説明できる。
4. **正規直交基底**における座標の公式を示し、**グラム＝シュミットの直交化法**を数学的帰納法で証明して具体的に計算できる。
5. **直交補空間** $W^\perp$ と**直交直和分解** $V = W \oplus W^\perp$、**直交射影** $P_W(v)$、および**最良近似定理**を証明して計算できる。
6. **最小二乗法**を $\operatorname{Im} A$ への直交射影として定式化し、**正規方程式** $A^{\mathsf T}Ax = A^{\mathsf T}b$ の導出と解の一意性（$A$ の列が一次独立のとき $A^{\mathsf T}A$ が正則）を証明して計算できる。
7. **直交行列** $Q^{\mathsf T}Q = I$ の同値条件（列が正規直交基底・内積の保存）と $\det Q = \pm 1$ を証明できる。

:::note 講義動画との対応
- **前編（11a：実内積の公理・ノルムとコーシー＝シュワルツ・直交と独立・グラム＝シュミットの直交化）**：[▶ 前編 0:00 から見る](video:linear_algebra_11_1@0:00)
- **後編（11b：直交補空間・直交射影と最良近似・最小二乗法・直交行列・確認問題）**：[▶ 後編 0:00 から見る](video:linear_algebra_11_2@0:00)
:::

## 2. 前提知識

本章では次の内容を使います。あやふやなところがあれば、先にリンク先の知識ノードを確認してください。

- **ベクトル空間・一次独立・基底・次元**（[ベクトル空間・基底・次元](node:vector_space_basis)）：部分空間の判定条件、一次独立性、および和空間の次元公式
  $$\dim(W_1 + W_2) = \dim W_1 + \dim W_2 - \dim(W_1 \cap W_2)$$
  を直交直和分解 $V = W \oplus W^\perp$ の次元計算で使います。また第06a回で予告した「一次独立と直交は別物」を本章で厳密に回収します。
- **核・像と連立一次方程式の可解性**（[核・像と次元定理](node:kernel_image_rank)）：行列 $A$ の像（列空間）$\operatorname{Im} A = \{Ax \mid x \in \mathbb{R}^n\}$ と、$Ax = b$ が解をもつ条件 $b \in \operatorname{Im} A$。最小二乗法は $b \notin \operatorname{Im} A$ のときに活躍します。
- **行列の転置と正則性**（[行列と線形写像・逆行列](node:linear_algebra_matrix)）：転置の積則 $(AB)^{\mathsf T} = B^{\mathsf T}A^{\mathsf T}$ と、正方行列 $M$ に対する「$Mx = \mathbf{0} \implies x = \mathbf{0}$ ならば $M$ は正則」という同値条件。
- **行列式の積公式と転置不変性**（[行列式](node:determinant)）：$\det(AB) = (\det A)(\det B)$ と $\det A^{\mathsf T} = \det A$ を直交行列の $\det Q = \pm 1$ の証明に使います。
- **固有ベクトルとの接続**（[固有値・対角化とスペクトル定理（二次形式）](node:eigen_quadratic_form)）：第10回で扱った行列 $A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$ の固有ベクトル $\begin{pmatrix} 1 \\ 1 \end{pmatrix}$ と $\begin{pmatrix} 1 \\ -1 \end{pmatrix}$ は直交していました（[▶ 前編 0:20 から見る](video:linear_algebra_11_1@0:20)）。なぜ偶然ではなく必然的に直交するのかは、次回の第12回で解明します。
- **連続関数の定積分**（[リーマン積分と微積分の基本定理](node:riemann_integral)）：閉区間 $[-1, 1]$ 上で連続な関数 $f$ が $f(x) \ge 0$ かつ $\int_{-1}^{1} f(x)\,dx = 0$ を満たすならば恒等的に $f(x) = 0$ であるという事実を、多項式空間の積分内積の正値性で使います。

## 3. 具体例：座標を内積で取り出し、最短距離を求める

一般の公理に入る前に、「直交する基底」と「垂線の足（直交射影）」がどれほど計算を簡単にするかを2つの具体的な場面で見ておきましょう。

### 3.1 斜交基底と正規直交基底での座標計算の違い

$\mathbb{R}^2$ の基底として斜めに交わる2本
$$v_1 = \begin{pmatrix} 1 \\ 1 \end{pmatrix}, \qquad v_2 = \begin{pmatrix} 1 \\ 2 \end{pmatrix}$$
をとります。ベクトル $w = \begin{pmatrix} 3 \\ 5 \end{pmatrix}$ を $w = c_1 v_1 + c_2 v_2$ と表すには、連立一次方程式
$$\begin{cases} c_1 + c_2 = 3 \\ c_1 + 2c_2 = 5 \end{cases}$$
を解く必要があり、掃き出し法で $c_1 = 1,\ c_2 = 2$ が得られます。次元が上がると、基底を変えるたびに大きな連立方程式を解かねばなりません。

一方、$v_1, v_2$ から後に学ぶグラム＝シュミットの直交化法で作られる「長さ $1$ で互いに直角な基底」
$$e_1 = \frac{1}{\sqrt{2}}\begin{pmatrix} 1 \\ 1 \end{pmatrix}, \qquad e_2 = \frac{1}{\sqrt{2}}\begin{pmatrix} -1 \\ 1 \end{pmatrix}$$
を使うと、同じ $w = \begin{pmatrix} 3 \\ 5 \end{pmatrix}$ の座標は連立方程式を解かずに、単なる内積（成分どうしの積の和）だけで
$$\langle w, e_1 \rangle = \frac{3\cdot 1 + 5\cdot 1}{\sqrt{2}} = 4\sqrt{2}, \qquad \langle w, e_2 \rangle = \frac{3(-1) + 5\cdot 1}{\sqrt{2}} = \sqrt{2}$$
と即座に求まります。実際、
$$4\sqrt{2}\, e_1 + \sqrt{2}\, e_2 = 4\begin{pmatrix} 1 \\ 1 \end{pmatrix} + \begin{pmatrix} -1 \\ 1 \end{pmatrix} = \begin{pmatrix} 3 \\ 5 \end{pmatrix} = w$$
と元のベクトルが復元されます。

### 3.2 直線への最短距離（直交射影の先取り）

$\mathbb{R}^2$ の点 $b = \begin{pmatrix} 3 \\ 1 \end{pmatrix}$ から、原点を通る直線 $W = \operatorname{span}\!\left(u\right)$（ただし $u = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$）へ下ろした垂線の足を考えます。直線上の点 $tu = \begin{pmatrix} t \\ t \end{pmatrix}$ までの距離の2乗は
$$\|b - tu\|^2 = (3 - t)^2 + (1 - t)^2 = 2t^2 - 8t + 10 = 2(t - 2)^2 + 2$$
なので、$t = 2$ のとき最小値 $2$（最短距離 $\sqrt{2}$）をとります。このときの垂線の足は
$$p = 2u = \begin{pmatrix} 2 \\ 2 \end{pmatrix} = \frac{\langle b, u \rangle}{\|u\|^2} u \qquad \left(\langle b, u \rangle = 3\cdot 1 + 1\cdot 1 = 4,\ \|u\|^2 = 1^2 + 1^2 = 2\right)$$
であり、残差ベクトル $b - p = \begin{pmatrix} 3 \\ 1 \end{pmatrix} - \begin{pmatrix} 2 \\ 2 \end{pmatrix} = \begin{pmatrix} 1 \\ -1 \end{pmatrix}$ は方向ベクトル $u = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$ と内積 $1\cdot 1 + (-1)\cdot 1 = 0$ で**直交**しています。

このように、「誤差を最小にする近似点」は「残差が部分空間と直交する点（直交射影）」と完全に一致します。これが第5節・第6節で一般次元へ拡張される**最良近似定理**と**最小二乗法**の核心です。

## 4. 定義・基本概念

### 4.1 実内積と内積空間

[▶ 前編 0:44 から見る](video:linear_algebra_11_1@0:44)

$\mathbb{R}^n$ の標準内積 $\langle x, y \rangle = x^{\mathsf T}y = \sum_{i=1}^n x_i y_i$ がもつ本質的な性質を3つの公理として抜き出すことで、一般の実ベクトル空間上に内積を定義します。

:::definition 実内積と実内積空間
実数体 $\mathbb{R}$ 上のベクトル空間 $V$ に対し、写像 $\langle \cdot, \cdot \rangle : V \times V \to \mathbb{R}$ が次の3公理を満たすとき、$\langle \cdot, \cdot \rangle$ を $V$ 上の**実内積**（real inner product）といい、組 $(V, \langle \cdot, \cdot \rangle)$ を**実内積空間**（または**計量ベクトル空間**）という。

1. **対称性**：任意の $x, y \in V$ に対し、
   $$\langle x, y \rangle = \langle y, x \rangle$$
2. **第1変数についての線形性**：任意の $x, y, z \in V$ と $a, b \in \mathbb{R}$ に対し、
   $$\langle ax + by, z \rangle = a\langle x, z \rangle + b\langle y, z \rangle$$
3. **正値性（正定値性）**：任意の $x \in V$ に対し、
   $$\langle x, x \rangle \ge 0, \qquad \text{かつ}\quad \langle x, x \rangle = 0 \iff x = \mathbf{0}$$
:::

公理1（対称性）と公理2（第1変数の線形性）を組み合わせると、**第2変数についての線形性**も直ちに従います（双線形性）。
$$\langle x, ay + bz \rangle = \langle ay + bz, x \rangle = a\langle y, x \rangle + b\langle z, x \rangle = a\langle x, y \rangle + b\langle x, z \rangle$$
また、$a = b = 0$ とおけば $\langle \mathbf{0}, y \rangle = \langle y, \mathbf{0} \rangle = 0$ も得られます。

[▶ 前編 1:04 から見る](video:linear_algebra_11_1@1:04)

内積は $\mathbb{R}^n$ の標準内積だけではありません。次の3つはいずれも3公理を満たす代表的な例です。

:::example 実内積の代表的な具体例
1. **$\mathbb{R}^n$ の標準内積**：$x = (x_1, \dots, x_n)^{\mathsf T},\ y = (y_1, \dots, y_n)^{\mathsf T}$ に対し
   $$\langle x, y \rangle = x^{\mathsf T}y = \sum_{i=1}^n x_i y_i$$
2. **重み付き内積**：正の実数 $w_1, \dots, w_n > 0$ を固定し、
   $$\langle x, y \rangle_w = \sum_{i=1}^n w_i x_i y_i$$
   と定める。すべての $w_i > 0$ なので $\sum w_i x_i^2 = 0 \iff x_1 = \cdots = x_n = 0$ となり、正値性が成り立つ（もし1つでも $w_i \le 0$ があると正値性が崩れる）。
3. **多項式空間 $P_2$ 上の積分内積**：実係数2次以下の多項式全体の空間 $P_2 = \{a_0 + a_1 x + a_2 x^2 \mid a_i \in \mathbb{R}\}$ に対し、
   $$\langle p, q \rangle = \int_{-1}^{1} p(x)q(x)\,dx$$
   対称性と積分の線形性は明らかであり、$\langle p, p \rangle = \int_{-1}^{1} p(x)^2\,dx \ge 0$。さらに連続関数 $p(x)^2 \ge 0$ の $[-1, 1]$ 上の積分が $0$ ならば $[-1, 1]$ 上で $p(x) = 0$（多項式として恒等的に $p(x) \equiv 0$）となるため、正値性も成り立つ。たとえば $1, x, x^2 \in P_2$ に対して
   $$\langle 1, x \rangle = \int_{-1}^{1} x\,dx = 0, \qquad \langle 1, x^2 \rangle = \int_{-1}^{1} x^2\,dx = \frac{2}{3}, \qquad \langle x^2, x^2 \rangle = \int_{-1}^{1} x^4\,dx = \frac{2}{5}$$
   である。
:::

:::warning 複素数体 $\mathbb{C}$ 上の内積との違い
複素ベクトル空間 $\mathbb{C}^n$ で $\sum x_i y_i$ のままにすると、$x = (1, i)^{\mathsf T}$ に対して $1^2 + i^2 = 0$ となり正値性が崩れます。複素数体上では共役をとるエルミート内積 $\langle x, y \rangle = \sum \overline{x_i} y_i$（または $\sum x_i \overline{y_i}$）を使い、対称性は $\langle y, x \rangle = \overline{\langle x, y \rangle}$ に置き換わります。本章では実数体 $\mathbb{R}$ 上の実内積に絞って議論します。
:::

### 4.2 ノルム・直交・正規直交基底

[▶ 前編 1:29 から見る](video:linear_algebra_11_1@1:29)

内積が定まると、ベクトルの「長さ」と「垂直さ」を次のように定義できます。

:::definition ノルムと距離
実内積空間 $V$ のベクトル $x \in V$ に対し、
$$\|x\| := \sqrt{\langle x, x \rangle}$$
を $x$ の**ノルム**（norm、または長さ）という。また2つのベクトル $x, y \in V$ の間の**距離**を $\|x - y\|$ で定める。$\|x\| = 1$ を満たすベクトルを**単位ベクトル**という。
:::

内積の公理から、ノルムは直ちに次の2性質を満たします（もう1つの性質「三角不等式」は第5節でコーシー＝シュワルツの不等式から導きます）。
- **非負性**：$\|x\| \ge 0$、かつ $\|x\| = 0 \iff x = \mathbf{0}$
- **斉次性**：任意のスカラー $c \in \mathbb{R}$ に対し $\|cx\| = \sqrt{\langle cx, cx \rangle} = \sqrt{c^2 \langle x, x \rangle} = |c|\|x\|$

:::definition 直交と正規直交基底
実内積空間 $V$ において：
1. $\langle x, y \rangle = 0$ のとき、$x$ と $y$ は**直交する**（orthogonal）といい、$x \perp y$ と書く。
2. ベクトルの組 $u_1, \dots, u_k$ がすべて非零で、$i \neq j$ ならば $u_i \perp u_j$ を満たすとき、**直交系**という（基底でもあるとき**直交基底**）。
3. さらにすべての $i$ で $\|e_i\| = 1$（すなわち $\langle e_i, e_j \rangle = \delta_{ij}$、クロネッカーのデルタ）を満たすとき、**正規直交系**という。それが $V$ の基底でもあるとき**正規直交基底**（orthonormal basis）という。
:::

### 4.3 直交補空間と直交射影

部分空間 $W$ に対して、「$W$ のすべてのベクトルと垂直なベクトルを集めた空間」を考えます。

:::definition 直交補空間 $W^\perp$
実内積空間 $V$ の部分空間 $W$ に対し、
$$W^\perp := \{ v \in V \mid \text{すべての } w \in W \text{ に対して } \langle v, w \rangle = 0 \}$$
を $W$ の**直交補空間**（orthogonal complement）という。
:::

たとえば $\mathbb{R}^3$（標準内積）において、原点を通る平面 $W : x + y + z = 0$ の直交補空間 $W^\perp$ は、法線ベクトル $n = (1, 1, 1)^{\mathsf T}$ が張る直線 $\operatorname{span}(n)$ です。逆に直線 $\operatorname{span}(n)$ の直交補空間は平面 $W$ になります。

第5節で示すとおり、有限次元実内積空間 $V$ では $V = W \oplus W^\perp$ と直和分解でき、任意の $v \in V$ は $v = p + q$（$p \in W,\ q \in W^\perp$）とただ一通りに書けます。

[▶ 後編 0:44 から見る](video:linear_algebra_11_2@0:44)

:::definition 直交射影 $P_W(v)$
直交直和分解 $V = W \oplus W^\perp$ における $v \in V$ の $W$ 成分 $p$ を、$v$ の $W$ への**直交射影**（orthogonal projection）といい、$P_W(v)$ と書く。$W$ の正規直交基底 $e_1, \dots, e_k$ を用いると
$$P_W(v) = \sum_{i=1}^{k} \langle v, e_i \rangle e_i$$
と表される（$W = \{\mathbf{0}\}$ のときは $P_W(v) = \mathbf{0}$）。また $W$ の直交基底 $u_1, \dots, u_k$（長さ $1$ とは限らない）を用いると、各 $e_i = u_i / \|u_i\|$ を代入して
$$P_W(v) = \sum_{i=1}^{k} \frac{\langle v, u_i \rangle}{\|u_i\|^2} u_i$$
となる。
:::

:::warning 正規直交基底でないときの落とし穴
公式 $P_W(v) = \sum_{i=1}^k \langle v, e_i \rangle e_i$ がそのまま使えるのは、**正規直交基底** $e_1, \dots, e_k$ を選んだときだけです。長さ $1$ でない直交基底 $u_1, \dots, u_k$ では必ず $\|u_i\|^2$ で割る必要があります。さらに互いに直交していない一般の基底 $v_1, \dots, v_k$ では、$\sum \frac{\langle v, v_i \rangle}{\|v_i\|^2} v_i$ は一般に $P_W(v)$ と一致しません（たとえば $v_1 = (1, 0)^{\mathsf T},\ v_2 = (1, 1)^{\mathsf T}$ は $\mathbb{R}^2$ の基底ですが、$v = (1, 0)^{\mathsf T}$ に対してこの和は $(1,0)^{\mathsf T} + \frac{1}{2}(1,1)^{\mathsf T} = (\frac{3}{2}, \frac{1}{2})^{\mathsf T} \neq v$ となります）。
:::

### 4.4 直交行列

正規直交基底を列に並べた正方行列は、線型代数全体で最も重要な行列族の一つです。

:::definition 直交行列
$n \times n$ の実正方行列 $Q$ が
$$Q^{\mathsf T}Q = I$$
を満たすとき、$Q$ を**直交行列**（orthogonal matrix）という。正方行列なので $Q^{\mathsf T}Q = I \iff QQ^{\mathsf T} = I \iff Q^{-1} = Q^{\mathsf T}$ である。
:::

直交行列は「逆行列をとるのに掃き出し法が要らず、転置するだけで済む」という極めて扱いやすい性質をもちます。

## 5. 定理・公式

### 5.1 コーシー＝シュワルツの不等式・三角不等式・角度の定義

内積空間のすべての幾何学的議論（距離・角度・近似）の土台となるのが、次の不等式です。

:::theorem コーシー＝シュワルツの不等式（Cauchy–Schwarz inequality）
実内積空間 $V$ の任意のベクトル $x, y \in V$ に対して、
$$|\langle x, y \rangle| \le \|x\|\|y\|$$
が成り立つ。等号が成り立つのは、$x$ と $y$ が**一次従属**のとき、かつそのときに限る。
:::

$\mathbb{R}^n$ の標準内積に当てはめると $\left|\sum_{i=1}^n x_i y_i\right| \le \sqrt{\sum_{i=1}^n x_i^2}\sqrt{\sum_{i=1}^n y_i^2}$、多項式空間 $P_2$ の積分内積に当てはめると $\left|\int_{-1}^{1} p(x)q(x)\,dx\right| \le \sqrt{\int_{-1}^{1} p(x)^2\,dx}\sqrt{\int_{-1}^{1} q(x)^2\,dx}$ という強力な積分不等式が、公理だけから一挙に得られます。

[▶ 前編 2:15 から見る](video:linear_algebra_11_1@2:15)

:::theorem 三角不等式とピタゴラスの定理
実内積空間 $V$ の任意の $x, y \in V$ に対して次が成り立つ。

1. **三角不等式**：$\|x + y\| \le \|x\| + \|y\|$（等号成立 $\iff x = \mathbf{0}$ または $y = \mathbf{0}$ または $x = cy\ (c > 0)$）
2. **ピタゴラスの定理**：$x \perp y$ ならば $\|x + y\|^2 = \|x\|^2 + \|y\|^2$
:::

[▶ 前編 2:32 から見る](video:linear_algebra_11_1@2:32)

さらに $x \neq \mathbf{0},\ y \neq \mathbf{0}$ のとき、コーシー＝シュワルツの不等式の両辺を $\|x\|\|y\| > 0$ で割ると
$$-1 \le \frac{\langle x, y \rangle}{\|x\|\|y\|} \le 1$$
が保証されます。$\cos : [0, \pi] \to [-1, 1]$ は全単射なので、
$$\cos\theta = \frac{\langle x, y \rangle}{\|x\|\|y\|} \qquad (0 \le \theta \le \pi)$$
を満たす実数 $\theta \in [0, \pi]$ が**ただ1つ**定まります。これを $x$ と $y$ の**なす角**と定義します。特に $\langle x, y \rangle = 0$ は $\cos\theta = 0$ すなわち $\theta = \frac{\pi}{2}$ に対応します。コーシー＝シュワルツの不等式のおかげで、多項式や関数の間にも「角度」が厳密に定義できるのです。

### 5.2 直交と一次独立性・正規直交基底の座標公式

[▶ 前編 2:40 から見る](video:linear_algebra_11_1@2:40)

:::theorem 直交系の一次独立性
実内積空間 $V$ において、$0$ でない互いに直交するベクトル $v_1, \dots, v_k$（$v_i \neq \mathbf{0}$、$i \neq j \implies \langle v_i, v_j \rangle = 0$）は**一次独立**である。
:::

:::warning 逆は成り立たない（第06回の回収）
[▶ 前編 3:03 から見る](video:linear_algebra_11_1@3:03)

「互いに直交する非零ベクトル $\implies$ 一次独立」は常に成り立ちますが、**逆は成り立ちません**。たとえば $\mathbb{R}^2$ の2本
$$v_1 = \begin{pmatrix} 1 \\ 0 \end{pmatrix}, \qquad v_2 = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$$
は一次独立（$\det \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix} = 1 \neq 0$）ですが、標準内積は $\langle v_1, v_2 \rangle = 1\cdot 1 + 0\cdot 1 = 1 \neq 0$ であり直交しません。一次独立は内積なしで定まる「線形空間の性質」、直交は内積を入れて初めて定まる「計量の性質」であり、直交の方が強い条件です。
:::

[▶ 前編 3:13 から見る](video:linear_algebra_11_1@3:13)

:::theorem 正規直交基底における座標の公式
$e_1, \dots, e_n$ を $n$ 次元実内積空間 $V$ の正規直交基底とする。このとき任意の $v \in V$ は
$$v = \sum_{i=1}^{n} \langle v, e_i \rangle e_i$$
と一意に展開される（$e_i$ 方向の座標が $c_i = \langle v, e_i \rangle$ で即座に求まる）。さらに、ノルムの2乗について
$$\|v\|^2 = \sum_{i=1}^{n} \langle v, e_i \rangle^2$$
が成り立つ（有限次元のパーセバルの等式）。
:::

### 5.3 グラム＝シュミットの直交化法

[▶ 前編 3:24 から見る](video:linear_algebra_11_1@3:24)

任意の一次独立なベクトルの組を、張る空間を保ったまま正規直交系へ変換する手順が**グラム＝シュミットの直交化法**です。

:::theorem グラム＝シュミットの直交化法（Gram–Schmidt orthogonalization）
実内積空間 $V$ の一次独立なベクトル $v_1, \dots, v_n$ に対し、次のように $u_1, \dots, u_n$ を順に定める。
$$u_1 = v_1, \qquad u_k = v_k - \sum_{j=1}^{k-1} \frac{\langle v_k, u_j \rangle}{\|u_j\|^2} u_j \quad (k = 2, \dots, n)$$
このときすべての $k$ で $u_k \neq \mathbf{0}$ であり、$u_1, \dots, u_n$ は互いに直交する。さらに各ベクトルを正規化した
$$e_k = \frac{u_k}{\|u_k\|} \qquad (k = 1, \dots, n)$$
は正規直交系であり、すべての $k = 1, \dots, n$ で
$$\operatorname{span}(e_1, \dots, e_k) = \operatorname{span}(u_1, \dots, u_k) = \operatorname{span}(v_1, \dots, v_k)$$
を満たす。

**系**：任意の有限次元実内積空間（$\dim V \ge 1$）は必ず正規直交基底をもつ。
:::

$u_k$ を作るときに $v_k$ から引いている $\sum_{j=1}^{k-1} \frac{\langle v_k, u_j \rangle}{\|u_j\|^2} u_j$ は、ちょうど「すでに直交化した空間 $\operatorname{span}(u_1, \dots, u_{k-1})$ への $v_k$ の直交射影」です。したがって $u_k$ は「$v_k$ から既存の直交方向の成分をすべて引き去った残り」にほかなりません。なお、手計算では途中でルート（$\sqrt{\phantom{x}}$）を増やさないために、**まず直交基底 $u_1, \dots, u_n$ を作り終えてから最後にまとめて正規化する**のが実用的です。

:::example 本編の例：$\mathbb{R}^2$ のベクトルの直交化
[▶ 前編 4:12 から見る](video:linear_algebra_11_1@4:12)

$\mathbb{R}^2$（標準内積）の $v_1 = \begin{pmatrix} 1 \\ 1 \end{pmatrix},\ v_2 = \begin{pmatrix} 1 \\ 2 \end{pmatrix}$ を正規直交化します。

1. $u_1 = v_1 = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$。$\|u_1\|^2 = 1^2 + 1^2 = 2$。
2. $\langle v_2, u_1 \rangle = 1\cdot 1 + 2\cdot 1 = 3$ より、
   $$u_2 = v_2 - \frac{\langle v_2, u_1 \rangle}{\|u_1\|^2} u_1 = \begin{pmatrix} 1 \\ 2 \end{pmatrix} - \frac{3}{2}\begin{pmatrix} 1 \\ 1 \end{pmatrix} = \begin{pmatrix} -1/2 \\ 1/2 \end{pmatrix}$$
3. **直交性の検算**：$\langle u_1, u_2 \rangle = 1\cdot\left(-\frac{1}{2}\right) + 1\cdot\frac{1}{2} = 0$。
4. **正規化**：$\|u_1\| = \sqrt{2}$、$\|u_2\| = \sqrt{\frac{1}{4} + \frac{1}{4}} = \frac{1}{\sqrt{2}}$ なので、
   $$e_1 = \frac{1}{\sqrt{2}}\begin{pmatrix} 1 \\ 1 \end{pmatrix}, \qquad e_2 = \frac{u_2}{\|u_2\|} = \frac{1}{\sqrt{2}}\begin{pmatrix} -1 \\ 1 \end{pmatrix}$$
   これが第3節（3.1）で用いた正規直交基底です。
:::

### 5.4 直交直和分解・最良近似定理・最小二乗法

[▶ 後編 0:07 から見る](video:linear_algebra_11_2@0:07)

:::theorem 直交直和分解
$n$ 次元実内積空間 $V$ の任意の部分空間 $W$ に対して、$W^\perp$ は $V$ の部分空間であり、直和分解
$$V = W \oplus W^\perp \qquad \text{（すなわち } V = W + W^\perp \text{ かつ } W \cap W^\perp = \{\mathbf{0}\}\text{）}$$
が成り立つ。したがって任意の $v \in V$ は $v = p + q$（$p \in W,\ q \in W^\perp$）とただ一通りに分解され、次元について
$$\dim W^\perp = n - \dim W$$
が成り立つ。また $(W^\perp)^\perp = W$ である。
:::

[▶ 後編 1:04 から見る](video:linear_algebra_11_2@1:04)

:::theorem 最良近似定理（Best approximation theorem）
有限次元実内積空間 $V$ の部分空間 $W$ と任意の $v \in V$ に対し、直交射影 $P_W(v) \in W$ は $W$ の中で $v$ に最も近い唯一の点である。すなわち、任意の $w \in W$ に対して
$$\|v - w\| \ge \|v - P_W(v)\|$$
が成り立ち、等号成立は $w = P_W(v)$ のときに限る。
:::

:::example 本編の例：直線への直交射影
$b = \begin{pmatrix} 3 \\ 1 \end{pmatrix}$ の直線 $W = \operatorname{span}(u)$（$u = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$）への直交射影は、$\langle b, u \rangle = 4,\ \|u\|^2 = 2$ より
$$P_W(b) = \frac{\langle b, u \rangle}{\|u\|^2} u = \frac{4}{2}\begin{pmatrix} 1 \\ 1 \end{pmatrix} = \begin{pmatrix} 2 \\ 2 \end{pmatrix}$$
残差 $b - P_W(b) = \begin{pmatrix} 1 \\ -1 \end{pmatrix}$ は $u$ と直交し、$b$ と $W$ の最短距離は $\|b - P_W(b)\| = \sqrt{1^2 + (-1)^2} = \sqrt{2}$ です。
:::

[▶ 後編 1:23 から見る](video:linear_algebra_11_2@1:23)

最良近似定理の最大の応用が**最小二乗法**です。データ点数 $m$ が未知数の個数 $n$ より多い連立一次方程式 $Ax = b$（$A$ は $m \times n$ 実行列、$b \in \mathbb{R}^m$）は、観測誤差などにより一般に解をもちません（$b \notin \operatorname{Im} A$）。そこで誤差のノルム $\|Ax - b\|$（あるいは二乗誤差 $\|Ax - b\|^2$）を最小にする $x \in \mathbb{R}^n$ を求めます。

:::theorem 最小二乗法と正規方程式（Normal equations）
$A$ を $m \times n$ 実行列、$b \in \mathbb{R}^m$ とする。$x \in \mathbb{R}^n$ が $\|Ax - b\|$ を最小にする（**最小二乗解**である）ための必要十分条件は、$x$ が**正規方程式**
$$A^{\mathsf T}Ax = A^{\mathsf T}b$$
を満たすことである。

さらに、**$A$ の列ベクトルが一次独立**（すなわち $\operatorname{rank} A = n$）ならば、$n \times n$ 行列 $A^{\mathsf T}A$ は正則であり、最小二乗解は
$$\hat{x} = (A^{\mathsf T}A)^{-1}A^{\mathsf T}b$$
とただ1つに定まる。このとき $b$ の $\operatorname{Im} A$ への直交射影は $P_{\operatorname{Im} A}(b) = A\hat{x} = A(A^{\mathsf T}A)^{-1}A^{\mathsf T}b$ である。
:::

:::warning 最小二乗解は $Ax = b$ の解ではない
$b \notin \operatorname{Im} A$ のとき、正規方程式の解 $\hat{x}$ を元の式に代入しても $A\hat{x} \neq b$ です。$\hat{x}$ は $Ax = b$ の解ではなく、$A\hat{x}$ が $b$ に最も近くなる（残差 $r = b - A\hat{x}$ が $\operatorname{Im} A$ と直交し $A^{\mathsf T}r = \mathbf{0}$ を満たす）という意味での**最良近似解**です。もちろん、$Ax = b$ がもともと解をもつとき（$b \in \operatorname{Im} A$）は残差 $0$ で通常の解と一致します。
:::

### 5.5 直交行列の特徴づけと性質

[▶ 後編 2:03 から見る](video:linear_algebra_11_2@2:03)

:::theorem 直交行列の同値条件と幾何的性質
$n \times n$ 実正方行列 $Q = \begin{pmatrix} q_1 & q_2 & \cdots & q_n \end{pmatrix}$ に対して、次の3条件は同値である。

1. $Q$ は直交行列である（$Q^{\mathsf T}Q = I$、すなわち $Q^{-1} = Q^{\mathsf T}$）。
2. $Q$ の列ベクトル $q_1, \dots, q_n$ は $\mathbb{R}^n$（標準内積）の正規直交基底をなす。
3. すべての $x, y \in \mathbb{R}^n$ に対して $\langle Qx, Qy \rangle = \langle x, y \rangle$（内積を保つ）。

さらに $Q$ が直交行列のとき、次が成り立つ。
- **長さと角度の保存**：すべての $x \in \mathbb{R}^n$ で $\|Qx\| = \|x\|$、および非零ベクトル間のなす角が不変。
- **行列式**：$\det Q = +1$ または $\det Q = -1$。[▶ 後編 2:28 から見る](video:linear_algebra_11_2@2:28)
- **行の正規直交性**：$QQ^{\mathsf T} = I$ より、$Q$ の行ベクトルも $\mathbb{R}^n$ の正規直交基底をなす。
:::

$\mathbb{R}^2$ の直交行列では、$\det Q = +1$ のものが回転行列 $R(\theta) = \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}$、$\det Q = -1$ のものが鏡映行列 $\begin{pmatrix} \cos\theta & \sin\theta \\ \sin\theta & -\cos\theta \end{pmatrix}$ に対応します。一般の $\mathbb{R}^n$ でも、直交行列は形と大きさを変えない剛体変換（等長変換）であり、$\det Q = +1$ は向きを保ち、$\det Q = -1$ は向きを反転します。

## 6. 導出・証明

講義で扱う重要な定理をすべて省略せずに証明します。

### 6.1 コーシー＝シュワルツの不等式と三角不等式の証明

[▶ 前編 1:49 から見る](video:linear_algebra_11_1@1:49)

:::proof コーシー＝シュワルツの不等式と等号成立条件
**場合1：$y = \mathbf{0}$ のとき**。左辺は $|\langle x, \mathbf{0} \rangle| = 0$、右辺は $\|x\|\|\mathbf{0}\| = 0$ なので等号が成り立つ。また $y = \mathbf{0}$ なので $x, y$ は（$0\cdot x + 1\cdot y = \mathbf{0}$ より）一次従属である。

**場合2：$y \neq \mathbf{0}$ のとき**。正値性より $\|y\|^2 > 0$ である。任意の実数 $t \in \mathbb{R}$ に対して $\|x - ty\|^2 \ge 0$ が成り立つ。内積の双線形性と対称性で展開すると、
$$0 \le \|x - ty\|^2 = \langle x - ty, x - ty \rangle = \|y\|^2 t^2 - 2\langle x, y \rangle t + \|x\|^2$$
これは $t$ に関する下に凸な2次関数（$\|y\|^2 > 0$）であり、すべての $t \in \mathbb{R}$ で $0$ 以上なので、判別式 $D$ は $D \le 0$ を満たす。すなわち
$$\frac{D}{4} = \langle x, y \rangle^2 - \|x\|^2\|y\|^2 \le 0 \implies \langle x, y \rangle^2 \le \|x\|^2\|y\|^2$$
両辺の平方根をとって $|\langle x, y \rangle| \le \|x\|\|y\|$ を得る。

**等号成立条件**（[▶ 前編 2:02 から見る](video:linear_algebra_11_1@2:02)）：上の2次式に頂点の値 $t_0 = \dfrac{\langle x, y \rangle}{\|y\|^2}$ を代入すると、
$$0 \le \|x - t_0 y\|^2 = \|x\|^2 - \frac{\langle x, y \rangle^2}{\|y\|^2}$$
となる。したがって、
$$|\langle x, y \rangle| = \|x\|\|y\| \iff \|x - t_0 y\|^2 = 0 \iff x - t_0 y = \mathbf{0} \iff x = t_0 y$$
（正値性を用いた）。$y \neq \mathbf{0}$ の下で $x = t_0 y$ となる実数 $t_0$ が存在することは、$x, y$ が一次従属であることと同値である。場合1と合わせて定理が完全に示された。∎
:::

:::proof 三角不等式とピタゴラスの定理
$\|x + y\|^2$ を内積の公理で展開すると、
$$\|x + y\|^2 = \langle x + y, x + y \rangle = \|x\|^2 + 2\langle x, y \rangle + \|y\|^2$$

- **$x \perp y$ のとき**：$\langle x, y \rangle = 0$ なので直ちに**ピタゴラスの定理** $\|x + y\|^2 = \|x\|^2 + \|y\|^2$ を得る。
- **一般の $x, y$ のとき**：コーシー＝シュワルツの不等式より $\langle x, y \rangle \le |\langle x, y \rangle| \le \|x\|\|y\|$ なので、
  $$\|x + y\|^2 \le \|x\|^2 + 2\|x\|\|y\| + \|y\|^2 = (\|x\| + \|y\|)^2$$
  両辺は非負なので平方根をとって $\|x + y\| \le \|x\| + \|y\|$ を得る。等号成立は $\langle x, y \rangle = \|x\|\|y\|$ のとき、すなわち $x = \mathbf{0}$ または $y = \mathbf{0}$ または $x, y$ が正の定数倍で一次従属（$x = cy,\ c > 0$）のときである。∎
:::

### 6.2 直交系の一次独立性と正規直交基底の座標公式の証明

:::proof 直交系の一次独立性
$v_1, \dots, v_k$ はすべて非零で互いに直交するとする。スカラー $c_1, \dots, c_k \in \mathbb{R}$ が
$$c_1 v_1 + c_2 v_2 + \cdots + c_k v_k = \mathbf{0}$$
を満たすとする。任意の $i \in \{1, \dots, k\}$ について、両辺と $v_i$ との内積をとると、線形性と直交性（$j \neq i$ で $\langle v_j, v_i \rangle = 0$）より
$$0 = \langle \mathbf{0}, v_i \rangle = \left\langle \sum_{j=1}^k c_j v_j, v_i \right\rangle = \sum_{j=1}^k c_j \langle v_j, v_i \rangle = c_i \langle v_i, v_i \rangle = c_i \|v_i\|^2$$
$v_i \neq \mathbf{0}$ より $\|v_i\|^2 > 0$ なので $c_i = 0$ が従う。すべての $i$ で $c_i = 0$ となるから、$v_1, \dots, v_k$ は一次独立である。∎
:::

:::proof 正規直交基底の座標公式とパーセバルの等式
$e_1, \dots, e_n$ は基底なので、任意の $v \in V$ は $v = \sum_{j=1}^n c_j e_j$ と一意に表される。両辺と $e_i$ の内積をとると、$\langle e_j, e_i \rangle = \delta_{ji}$ より
$$\langle v, e_i \rangle = \sum_{j=1}^n c_j \langle e_j, e_i \rangle = c_i$$
よって $v = \sum_{i=1}^n \langle v, e_i \rangle e_i$。さらに自分自身との内積をとると、
$$\|v\|^2 = \left\langle \sum_{i=1}^n c_i e_i, \sum_{j=1}^n c_j e_j \right\rangle = \sum_{i=1}^n \sum_{j=1}^n c_i c_j \delta_{ij} = \sum_{i=1}^n c_i^2 = \sum_{i=1}^n \langle v, e_i \rangle^2$$
が得られる。∎
:::

### 6.3 グラム＝シュミットの直交化法の証明（数学的帰納法）

[▶ 前編 3:53 から見る](video:linear_algebra_11_1@3:53)

:::proof 数学的帰納法による証明
一次独立な $v_1, \dots, v_n$ に対し、各 $k = 1, \dots, n$ について次の2つの主張を同時に帰納法で示す。
- (a) $u_1, \dots, u_k$ はすべて非零で互いに直交する（$1 \le i < j \le k \implies \langle u_j, u_i \rangle = 0$）。
- (b) $\operatorname{span}(u_1, \dots, u_k) = \operatorname{span}(v_1, \dots, v_k)$。

**基底段階（$k = 1$）**：$v_1, \dots, v_n$ は一次独立なので $v_1 \neq \mathbf{0}$。よって $u_1 = v_1 \neq \mathbf{0}$ であり、$\operatorname{span}(u_1) = \operatorname{span}(v_1)$ が自明に成り立つ。

**帰納段階（$k - 1 \implies k$）**：$k - 1$（$2 \le k \le n$）まで (a), (b) が成り立つと仮定する。仮定より $\|u_j\|^2 > 0$（$1 \le j \le k-1$）なので、
$$u_k := v_k - \sum_{j=1}^{k-1} \frac{\langle v_k, u_j \rangle}{\|u_j\|^2} u_j$$
は矛盾なく定義できる。

1. **直交性**：任意の $i \in \{1, \dots, k-1\}$ に対し、帰納法の仮定 (a)（$j \neq i$ で $\langle u_j, u_i \rangle = 0$）を使うと、
   $$\langle u_k, u_i \rangle = \langle v_k, u_i \rangle - \sum_{j=1}^{k-1} \frac{\langle v_k, u_j \rangle}{\|u_j\|^2} \langle u_j, u_i \rangle = \langle v_k, u_i \rangle - \frac{\langle v_k, u_i \rangle}{\|u_i\|^2} \|u_i\|^2 = 0$$
2. **非零性（$u_k \neq \mathbf{0}$）**：もし $u_k = \mathbf{0}$ と仮定すると、定義式より
   $$v_k = \sum_{j=1}^{k-1} \frac{\langle v_k, u_j \rangle}{\|u_j\|^2} u_j \in \operatorname{span}(u_1, \dots, u_{k-1}) = \operatorname{span}(v_1, \dots, v_{k-1})$$
   となり、$v_k$ が $v_1, \dots, v_{k-1}$ の線形結合で表されることになって $v_1, \dots, v_n$ の一次独立性に反する。よって必ず $u_k \neq \mathbf{0}$ である。
3. **張る空間の一致**：定義式より $u_k$ は $v_k$ と $u_1, \dots, u_{k-1} \in \operatorname{span}(v_1, \dots, v_{k-1})$ の線形結合なので $u_k \in \operatorname{span}(v_1, \dots, v_k)$、よって $\operatorname{span}(u_1, \dots, u_k) \subset \operatorname{span}(v_1, \dots, v_k)$。逆に $v_k = u_k + \sum_{j=1}^{k-1} \frac{\langle v_k, u_j \rangle}{\|u_j\|^2} u_j \in \operatorname{span}(u_1, \dots, u_k)$ かつ $v_1, \dots, v_{k-1} \in \operatorname{span}(u_1, \dots, u_{k-1})$ なので逆の包含も成り立つ。よって (b) が示された。

最後に各 $u_k \neq \mathbf{0}$ を $e_k = u_k / \|u_k\|$ と正規化すれば、非零スカラー倍は直交性も張る空間も変えないため、$e_1, \dots, e_n$ は求める正規直交系になる。有限次元実内積空間 $V$ の任意の基底にこの手順を適用すれば、正規直交基底の存在（系）も直ちに示される。∎
:::

### 6.4 直交直和分解と最良近似定理の証明

[▶ 後編 0:20 から見る](video:linear_algebra_11_2@0:20)

:::proof $W^\perp$ の部分空間性・$V = W \oplus W^\perp$・$(W^\perp)^\perp = W$
1. **$W^\perp$ が部分空間であること**：任意の $w \in W$ で $\langle \mathbf{0}, w \rangle = 0$ なので $\mathbf{0} \in W^\perp$。また $u, v \in W^\perp$ と $a, b \in \mathbb{R}$ に対し、任意の $w \in W$ で
   $$\langle au + bv, w \rangle = a\langle u, w \rangle + b\langle v, w \rangle = 0 + 0 = 0$$
   よって $au + bv \in W^\perp$。
2. **$W \cap W^\perp = \{\mathbf{0}\}$**：$w \in W \cap W^\perp$ とすると、$w$ は $W$ の元すべてと直交するので特に自分自身と直交し $\langle w, w \rangle = 0$。内積の正値性より $w = \mathbf{0}$。
3. **$V = W + W^\perp$**：$W = \{\mathbf{0}\}$ なら $W^\perp = V$ で自明。$\dim W = k \ge 1$ のとき、グラム＝シュミットの系より $W$ の正規直交基底 $e_1, \dots, e_k$ をとれる。任意の $v \in V$ に対し、
   $$p := \sum_{i=1}^{k} \langle v, e_i \rangle e_i \in W$$
   とおく。各 $j = 1, \dots, k$ に対して $\langle e_i, e_j \rangle = \delta_{ij}$ より
   $$\langle v - p, e_j \rangle = \langle v, e_j \rangle - \sum_{i=1}^{k} \langle v, e_i \rangle \delta_{ij} = \langle v, e_j \rangle - \langle v, e_j \rangle = 0$$
   任意の $w = \sum_{j=1}^{k} c_j e_j \in W$ についても $\langle v - p, w \rangle = \sum_{j=1}^{k} c_j \langle v - p, e_j \rangle = 0$ となるので $v - p \in W^\perp$。よって $v = p + (v - p) \in W + W^\perp$。
4. **次元公式と二重直交補空間**：第06b回の次元公式より
   $$n = \dim V = \dim(W + W^\perp) = \dim W + \dim W^\perp - \dim(W \cap W^\perp) = \dim W + \dim W^\perp$$
   よって $\dim W^\perp = n - \dim W$。さらに任意の $w \in W$ は定義よりすべての $u \in W^\perp$ と直交するので $W \subset (W^\perp)^\perp$。両辺の次元はともに $\dim W$（$\dim (W^\perp)^\perp = n - \dim W^\perp = \dim W$）なので $(W^\perp)^\perp = W$ が成り立つ。∎
:::

:::proof 最良近似定理（ピタゴラスの定理による証明）
任意の $w \in W$ に対し、$v - w$ を
$$v - w = \bigl(v - P_W(v)\bigr) + \bigl(P_W(v) - w\bigr)$$
と2項に分解する。定義より第1項 $v - P_W(v) \in W^\perp$ であり、第2項は $W$ の2つの元の差なので $P_W(v) - w \in W$ である。したがってこの2項は直交する。ピタゴラスの定理より、
$$\|v - w\|^2 = \|v - P_W(v)\|^2 + \|P_W(v) - w\|^2 \ge \|v - P_W(v)\|^2$$
両辺は非負なので $\|v - w\| \ge \|v - P_W(v)\|$ を得る。等号が成り立つのは $\|P_W(v) - w\|^2 = 0$、すなわち正値性より $P_W(v) - w = \mathbf{0} \iff w = P_W(v)$ のとき、かつそのときに限る。∎
:::

### 6.5 正規方程式と直交行列の性質の証明

[▶ 後編 1:47 から見る](video:linear_algebra_11_2@1:47)

:::proof 正規方程式の導出と $A^{\mathsf T}A$ の正則性
$W = \operatorname{Im} A = \{Ax \mid x \in \mathbb{R}^n\} \subset \mathbb{R}^m$ とおく。最良近似定理より、$x \in \mathbb{R}^n$ が $\|Ax - b\|$ を最小にすることと、$Ax = P_W(b)$ であることは同値であり、それは残差 $b - Ax$ が $W = \operatorname{Im} A$ と直交することと同値である。

$A$ の列ベクトルを $a_1, \dots, a_n \in \mathbb{R}^m$ とすると、$W = \operatorname{span}(a_1, \dots, a_n)$ なので、
$$b - Ax \in (\operatorname{Im} A)^\perp \iff \text{すべての } j=1,\dots,n \text{ で } a_j^{\mathsf T}(b - Ax) = 0 \iff A^{\mathsf T}(b - Ax) = \mathbf{0}$$
これを移項して正規方程式 $A^{\mathsf T}Ax = A^{\mathsf T}b$ を得る。

**解の一意性**：$A$ の列ベクトルが一次独立（すなわち $Ax = \mathbf{0} \implies x = \mathbf{0}$）とする。$n \times n$ 行列 $A^{\mathsf T}A$ に対し $A^{\mathsf T}Ax = \mathbf{0}$ と仮定して、両辺の左から $x^{\mathsf T}$ を掛けると
$$0 = x^{\mathsf T}A^{\mathsf T}Ax = (Ax)^{\mathsf T}(Ax) = \|Ax\|^2$$
内積の正値性より $Ax = \mathbf{0}$、さらに $A$ の列の一次独立性より $x = \mathbf{0}$ が従う。同次方程式 $(A^{\mathsf T}A)x = \mathbf{0}$ が自明解しかもたないので、正方行列 $A^{\mathsf T}A$ は正則であり、最小二乗解は $\hat{x} = (A^{\mathsf T}A)^{-1}A^{\mathsf T}b$ と一意に定まる。∎
:::

:::proof 直交行列の同値条件と $\det Q = \pm 1$
$Q = \begin{pmatrix} q_1 & \cdots & q_n \end{pmatrix}$ とおく。

- **$(1) \iff (2)$**：$Q^{\mathsf T}$ の第 $i$ 行は $q_i^{\mathsf T}$、$Q$ の第 $j$ 列は $q_j$ なので、積 $Q^{\mathsf T}Q$ の $(i, j)$ 成分は $q_i^{\mathsf T}q_j = \langle q_i, q_j \rangle$ である。したがって $Q^{\mathsf T}Q = I \iff \langle q_i, q_j \rangle = \delta_{ij}$。これは $q_1, \dots, q_n$ が正規直交系（よって一次独立で $n$ 本なので $\mathbb{R}^n$ の正規直交基底）であることと同値である。
- **$(1) \implies (3)$**：任意の $x, y \in \mathbb{R}^n$ に対し、
  $$\langle Qx, Qy \rangle = (Qx)^{\mathsf T}(Qy) = x^{\mathsf T}Q^{\mathsf T}Qy = x^{\mathsf T}Iy = x^{\mathsf T}y = \langle x, y \rangle$$
- **$(3) \implies (2)$**：標準基底 $e_1, \dots, e_n$ に対し $Qe_i = q_i$ なので、$\langle q_i, q_j \rangle = \langle Qe_i, Qe_j \rangle = \langle e_i, e_j \rangle = \delta_{ij}$。よって $(2)$ が成り立つ。
- **$\det Q = \pm 1$**：行列式の積公式と転置不変性 $\det Q^{\mathsf T} = \det Q$ より、
  $$1 = \det I = \det(Q^{\mathsf T}Q) = (\det Q^{\mathsf T})(\det Q) = (\det Q)^2$$
  $Q$ は実行列なので $\det Q \in \mathbb{R}$ であり、$\det Q = \pm 1$ が従う。∎
:::

## 7. 図解・グラフ

:::figure{src="figures/cauchy_schwarz_proj.svg" alt="ベクトル x と y のなす角 θ、x の y 方向への直交射影、および垂線を描いた図。射影の長さ |〈x, y〉|/‖y‖ が元の長さ ‖x‖ 以下であることが直角三角形から視覚的にわかる。"}
**図1** コーシー＝シュワルツの不等式の幾何的意味。$x$ を $y$ の方向へ直交射影したベクトルの長さ $\dfrac{|\langle x, y \rangle|}{\|y\|}$ は直角三角形の底辺にあたり、斜辺である $\|x\|$ を超えない（すなわち $|\langle x, y \rangle| \le \|x\|\|y\|$）。等号は垂線の長さが $0$、つまり $x$ と $y$ が一直線上に並ぶ（一次従属）ときに限る。[▶ 前編 1:29 から見る](video:linear_algebra_11_1@1:29)
:::

:::figure{src="figures/gram_schmidt_2d.svg" alt="R^2 のベクトル v1=(1,1) と v2=(1,2) にグラム＝シュミットの直交化を適用する過程。v2 から射影成分 (3/2)u1 を引いて直交ベクトル u2=(-1/2, 1/2) を作り、単位円上に正規化基底 e1, e2 を得る様子。"}
**図2** グラム＝シュミットの直交化法（本編の例 $v_1 = (1, 1)^{\mathsf T},\ v_2 = (1, 2)^{\mathsf T}$）。$v_2$ から $u_1$ 方向の射影 $\frac{3}{2}u_1 = (\frac{3}{2}, \frac{3}{2})^{\mathsf T}$ を引き去ることで、$u_1$ と直角に交わる $u_2 = (-\frac{1}{2}, \frac{1}{2})^{\mathsf T}$ が得られ、単位円上へ縮尺を揃えると正規直交基底 $e_1, e_2$ が完成する。[▶ 前編 3:24 から見る](video:linear_algebra_11_1@3:24)
:::

:::figure{src="figures/best_approx_plane.svg" alt="3次元空間内の平面 W: x+y+z=0 と、点 b=(1,2,3)、平面への直交射影 PW(b)=(-1,0,1)、法線方向の残差 b-PW(b)=(2,2,2)、および平面上の別の点 w が作る直角三角形の図。"}
**図3** 平面 $W : x + y + z = 0$ への直交射影と最良近似定理（確認問題2の幾何）。$b - P_W(b) = (2, 2, 2)^{\mathsf T} \in W^\perp$ と $P_W(b) - w \in W$ が直交するため、ピタゴラスの定理 $\|b - w\|^2 = \|b - P_W(b)\|^2 + \|P_W(b) - w\|^2$ により $P_W(b) = (-1, 0, 1)^{\mathsf T}$ が平面上の最短点となる。[▶ 後編 1:04 から見る](video:linear_algebra_11_2@1:04)
:::

:::figure{src="figures/least_squares_line.svg" alt="3つのデータ点 (0,1), (1,2), (2,4) と最小二乗直線 y = 5/6 + (3/2)x のグラフ。各データ点から直線への鉛直方向の残差 r1=1/6, r2=-1/3, r3=1/6 を赤い線分で示している。"}
**図4** 3点 $(0, 1),\ (1, 2),\ (2, 4)$ に対する最小二乗直線 $y = \frac{5}{6} + \frac{3}{2}x$（確認問題3）。3点は一直線上にないため $Ax = \mathbf{b}$ は解をもたないが、正規方程式を解くことで鉛直方向の残差 $r = (\frac{1}{6}, -\frac{1}{3}, \frac{1}{6})^{\mathsf T}$ の二乗和 $\|r\|^2 = \frac{1}{6}$ を最小にする直線がただ1つ定まる。[▶ 後編 4:44 から見る](video:linear_algebra_11_2@4:44)
:::

## 8. 応用例

### 8.1 多項式空間の直交化（ルジャンドル多項式への入口）

グラム＝シュミットの直交化法は数ベクトル $\mathbb{R}^n$ に限らず、どんな実内積空間でもそのまま動きます。多項式空間 $P_2$ に積分内積 $\langle p, q \rangle = \int_{-1}^{1} p(x)q(x)\,dx$ を入れ、標準基底 $\{1, x, x^2\}$ を直交化してみましょう。

1. $u_0(x) = 1$。$\|u_0\|^2 = \int_{-1}^{1} 1\,dx = 2$。
2. $\langle x, 1 \rangle = \int_{-1}^{1} x\,dx = 0$（奇関数なので $0$）より、$u_1(x) = x$。$\|u_1\|^2 = \int_{-1}^{1} x^2\,dx = \frac{2}{3}$。
3. $\langle x^2, 1 \rangle = \int_{-1}^{1} x^2\,dx = \frac{2}{3}$、$\langle x^2, x \rangle = \int_{-1}^{1} x^3\,dx = 0$ より、
   $$u_2(x) = x^2 - \frac{2/3}{2}\cdot 1 - \frac{0}{2/3}\cdot x = x^2 - \frac{1}{3}$$
   ノルムの2乗は $\|u_2\|^2 = \int_{-1}^{1} \left(x^2 - \frac{1}{3}\right)^2 dx = \frac{8}{45}$ です。

各 $u_k$ を $P_k(1) = 1$ となるように定数倍すると、
$$P_0(x) = 1, \qquad P_1(x) = x, \qquad P_2(x) = \frac{1}{2}(3x^2 - 1)$$
が得られます。これが数値解析（ガウス求積法）や電磁気学・量子力学（球面調和関数）に頻出する**ルジャンドル多項式**です。

### 8.2 QR 分解と数値計算の安定性

列ベクトル $v_1, \dots, v_n$ が一次独立な $m \times n$ 行列 $A = \begin{pmatrix} v_1 & \cdots & v_n \end{pmatrix}$ にグラム＝シュミットを適用して正規直交系 $e_1, \dots, e_n$ を作ると、各 $v_k$ は $e_1, \dots, e_k$ の線形結合
$$v_k = \sum_{i=1}^{k} \langle v_k, e_i \rangle e_i \qquad \left(\text{対角成分は } \langle v_k, e_k \rangle = \|u_k\| > 0\right)$$
で表されます。これを行列の積にまとめると **$QR$ 分解** $A = QR$（$Q = (e_1\ \cdots\ e_n)$ は $Q^{\mathsf T}Q = I_n$ を満たし、$R$ は対角成分が正の $n \times n$ 上三角行列）になります。

たとえば第5節（5.3）の $v_1 = (1, 1)^{\mathsf T},\ v_2 = (1, 2)^{\mathsf T}$ では、
$$A = \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix} = \frac{1}{\sqrt{2}}\begin{pmatrix} 1 & -1 \\ 1 & 1 \end{pmatrix} \begin{pmatrix} \sqrt{2} & \frac{3}{\sqrt{2}} \\ 0 & \frac{1}{\sqrt{2}} \end{pmatrix} = QR$$
となります。最小二乗法の正規方程式 $A^{\mathsf T}Ax = A^{\mathsf T}b$ に $A = QR$ を代入すると、$Q^{\mathsf T}Q = I$ より $R^{\mathsf T}Rx = R^{\mathsf T}Q^{\mathsf T}b$、$R^{\mathsf T}$ は正則なので
$$Rx = Q^{\mathsf T}b$$
という上三角方程式に帰着します。実用的な数値計算ライブラリ（NumPy の `lstsq` など）では、$A^{\mathsf T}A$ を直接作ると丸め誤差が増幅されやすいため、$QR$ 分解（または特異値分解）を使って最小二乗問題を解きます。

### 8.3 微分積分・フーリエ解析とのつながり

- **多変数の極値問題・ラグランジュの未定乗数法との一致**：二乗誤差 $E(x) = \|Ax - b\|^2 = x^{\mathsf T}A^{\mathsf T}Ax - 2b^{\mathsf T}Ax + b^{\mathsf T}b$ の勾配を $0$ とおくと $\nabla E(x) = 2(A^{\mathsf T}Ax - A^{\mathsf T}b) = \mathbf{0}$ となり、幾何的に導いた正規方程式と完全に一致します。また、平面 $x + y + z = 0$ 上で点 $(1, 2, 3)^{\mathsf T}$ に最も近い点を求める問題（問2）は、制約条件 $g(x,y,z) = x+y+z = 0$ の下で $f(x,y,z) = (x-1)^2 + (y-2)^2 + (z-3)^2$ を最小化する問題として、大学微分積分の [極値・陰関数定理・ラグランジュ未定乗数法](text:calc_09_extrema_lagrange) でも解くことができます（$\nabla f = \lambda \nabla g$ から残差が法線方向＝$W^\perp$ に一致することが微分法からも現れます）。
- **フーリエ級数**：区間 $[-\pi, \pi]$ 上の関数空間に積分内積 $\langle f, g \rangle = \int_{-\pi}^{\pi} f(x)g(x)\,dx$ を入れると、$\{1, \cos nx, \sin nx\}$ は直交系をなし、フーリエ係数の公式は正規直交基底における座標公式 $c_i = \langle v, e_i \rangle$ の無限次元版になっています（[直交性とフーリエ級数](node:fourier_series)）。

:::code{lang="python" title="Python（sympy）でグラム＝シュミット・射影・最小二乗法を確かめる"}
```python
import sympy as sp

# 1. グラム＝シュミット（確認問題1）
vs = [sp.Matrix([1, 1, 0]), sp.Matrix([1, 0, 1]), sp.Matrix([0, 1, 1])]
es = sp.GramSchmidt(vs, orthonormal=True)
Q = sp.Matrix.hstack(*es)
print("Q^T Q =", sp.simplify(Q.T * Q))  # 単位行列 I_3

# 2. 最小二乗直線（確認問題3）
A = sp.Matrix([[1, 0], [1, 1], [1, 2]])
b = sp.Matrix([1, 2, 4])
x_hat = (A.T * A).LUsolve(A.T * b)
r = b - A * x_hat
print("x_hat =", x_hat.T, "A^T r =", (A.T * r).T)  # [5/6, 3/2], [0, 0]
```
:::

## 9. 演習問題と解答

まず自分で解いてから、「解答を見る」を開いてください。問1〜問3 は講義の確認問題です（[▶ 後編 2:39 から見る](video:linear_algebra_11_2@2:39)）。

:::exercise{id="q1"} 問1（講義の確認問題1：3×3 のグラム＝シュミット）
$\mathbb{R}^3$（標準内積）の3本のベクトル
$$v_1 = \begin{pmatrix} 1 \\ 1 \\ 0 \end{pmatrix}, \qquad v_2 = \begin{pmatrix} 1 \\ 0 \\ 1 \end{pmatrix}, \qquad v_3 = \begin{pmatrix} 0 \\ 1 \\ 1 \end{pmatrix}$$
をグラム＝シュミットの直交化法で正規直交化せよ。

:::solution
[▶ 後編 3:16 から見る](video:linear_algebra_11_2@3:16)

1. **$u_1$**：$u_1 = v_1 = \begin{pmatrix} 1 \\ 1 \\ 0 \end{pmatrix}$。$\|u_1\|^2 = 1^2 + 1^2 + 0^2 = 2$。
2. **$u_2$**：$\langle v_2, u_1 \rangle = 1\cdot 1 + 0\cdot 1 + 1\cdot 0 = 1$ より、
   $$u_2 = v_2 - \frac{1}{2}u_1 = \begin{pmatrix} 1 \\ 0 \\ 1 \end{pmatrix} - \frac{1}{2}\begin{pmatrix} 1 \\ 1 \\ 0 \end{pmatrix} = \begin{pmatrix} 1/2 \\ -1/2 \\ 1 \end{pmatrix}$$
   $\|u_2\|^2 = \frac{1}{4} + \frac{1}{4} + 1 = \frac{3}{2}$。
3. **$u_3$**：$\langle v_3, u_1 \rangle = 0\cdot 1 + 1\cdot 1 + 1\cdot 0 = 1$、$\langle v_3, u_2 \rangle = 0\cdot\frac{1}{2} + 1\cdot\left(-\frac{1}{2}\right) + 1\cdot 1 = \frac{1}{2}$ より、$\frac{\langle v_3, u_2 \rangle}{\|u_2\|^2} = \frac{1/2}{3/2} = \frac{1}{3}$。したがって
   $$u_3 = v_3 - \frac{1}{2}u_1 - \frac{1}{3}u_2 = \begin{pmatrix} 0 \\ 1 \\ 1 \end{pmatrix} - \begin{pmatrix} 1/2 \\ 1/2 \\ 0 \end{pmatrix} - \begin{pmatrix} 1/6 \\ -1/6 \\ 1/3 \end{pmatrix} = \begin{pmatrix} -2/3 \\ 2/3 \\ 2/3 \end{pmatrix}$$
4. **直交性の検算**：$\langle u_1, u_2 \rangle = \frac{1}{2} - \frac{1}{2} + 0 = 0$、$\langle u_1, u_3 \rangle = -\frac{2}{3} + \frac{2}{3} + 0 = 0$、$\langle u_2, u_3 \rangle = -\frac{1}{3} - \frac{1}{3} + \frac{2}{3} = 0$。
5. **正規化**：$\|u_1\| = \sqrt{2}$、$\|u_2\| = \sqrt{\frac{3}{2}} = \frac{\sqrt{6}}{2}$、$\|u_3\| = \frac{2\sqrt{3}}{3}$ でそれぞれ割ると、
   $$e_1 = \frac{1}{\sqrt{2}}\begin{pmatrix} 1 \\ 1 \\ 0 \end{pmatrix}, \qquad e_2 = \frac{1}{\sqrt{6}}\begin{pmatrix} 1 \\ -1 \\ 2 \end{pmatrix}, \qquad e_3 = \frac{1}{\sqrt{3}}\begin{pmatrix} -1 \\ 1 \\ 1 \end{pmatrix}$$
   （3本を列に並べた行列 $Q = (e_1\ e_2\ e_3)$ は $Q^{\mathsf T}Q = I_3$ を満たす直交行列になる。）
:::
:::

:::exercise{id="q2"} 問2（講義の確認問題2：平面への直交射影と距離）
$\mathbb{R}^3$（標準内積）において、点 $b = \begin{pmatrix} 1 \\ 2 \\ 3 \end{pmatrix}$ の平面 $W = \left\{(x, y, z)^{\mathsf T} \in \mathbb{R}^3 \;\middle|\; x + y + z = 0\right\}$ への直交射影 $P_W(b)$ と、点 $b$ から平面 $W$ までの距離を求めよ。

:::solution
[▶ 後編 4:11 から見る](video:linear_algebra_11_2@4:11)

平面 $W$ の方程式 $x + y + z = 0$ は $\langle n, (x, y, z)^{\mathsf T} \rangle = 0$（ただし法線ベクトル $n = \begin{pmatrix} 1 \\ 1 \\ 1 \end{pmatrix}$）と書けるので、直交補空間 $W^\perp$ は $n$ 1本で張られる1次元部分空間 $W^\perp = \operatorname{span}(n)$ である。

直交直和分解 $\mathbb{R}^3 = W \oplus W^\perp$ より $P_W(b) = b - P_{W^\perp}(b)$ を使うと、$W$ の基底を2本求めて直交化するよりもはるかに速く計算できる。$\langle b, n \rangle = 1 + 2 + 3 = 6$、$\|n\|^2 = 1^2 + 1^2 + 1^2 = 3$ なので、
$$P_{W^\perp}(b) = \frac{\langle b, n \rangle}{\|n\|^2} n = \frac{6}{3}\begin{pmatrix} 1 \\ 1 \\ 1 \end{pmatrix} = \begin{pmatrix} 2 \\ 2 \\ 2 \end{pmatrix}$$
よって直交射影は
$$P_W(b) = b - P_{W^\perp}(b) = \begin{pmatrix} 1 \\ 2 \\ 3 \end{pmatrix} - \begin{pmatrix} 2 \\ 2 \\ 2 \end{pmatrix} = \begin{pmatrix} -1 \\ 0 \\ 1 \end{pmatrix}$$
（実際 $(-1) + 0 + 1 = 0$ なので $W$ に属し、残差 $(2, 2, 2)^{\mathsf T}$ は $W$ のすべてのベクトルと直交する。）

点 $b$ と平面 $W$ の距離は残差のノルムなので、
$$\|b - P_W(b)\| = \left\|\begin{pmatrix} 2 \\ 2 \\ 2 \end{pmatrix}\right\| = \sqrt{4 + 4 + 4} = 2\sqrt{3}$$
**答え**：直交射影 $P_W(b) = \begin{pmatrix} -1 \\ 0 \\ 1 \end{pmatrix}$、距離 $2\sqrt{3}$。
:::
:::

:::exercise{id="q3"} 問3（講義の確認問題3：最小二乗直線）
3点 $(0, 1),\ (1, 2),\ (2, 4)$ に最小二乗直線 $y = a + bx$ を当てはめよ。また、得られた最小二乗解の残差ベクトル $r$ を求め、$A^{\mathsf T}r = \mathbf{0}$ となることを確かめよ。

:::solution
[▶ 後編 4:44 から見る](video:linear_algebra_11_2@4:44)

3点を $y = a + bx$ に代入した連立方程式 $A\begin{pmatrix} a \\ b \end{pmatrix} = \mathbf{b}$ は
$$A = \begin{pmatrix} 1 & 0 \\ 1 & 1 \\ 1 & 2 \end{pmatrix}, \qquad \mathbf{b} = \begin{pmatrix} 1 \\ 2 \\ 4 \end{pmatrix}$$
で与えられる（3点は一直線上にないので解をもたない）。正規方程式 $A^{\mathsf T}A \begin{pmatrix} a \\ b \end{pmatrix} = A^{\mathsf T}\mathbf{b}$ の係数行列と右辺を計算すると、
$$A^{\mathsf T}A = \begin{pmatrix} 1 & 1 & 1 \\ 0 & 1 & 2 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ 1 & 1 \\ 1 & 2 \end{pmatrix} = \begin{pmatrix} 3 & 3 \\ 3 & 5 \end{pmatrix}, \qquad A^{\mathsf T}\mathbf{b} = \begin{pmatrix} 1 & 1 & 1 \\ 0 & 1 & 2 \end{pmatrix}\begin{pmatrix} 1 \\ 2 \\ 4 \end{pmatrix} = \begin{pmatrix} 7 \\ 10 \end{pmatrix}$$
拡大係数行列を掃き出し法で解く：
$$\left(\begin{array}{cc|c} 3 & 3 & 7 \\ 3 & 5 & 10 \end{array}\right) \xrightarrow{R_2 \leftarrow R_2 - R_1} \left(\begin{array}{cc|c} 3 & 3 & 7 \\ 0 & 2 & 3 \end{array}\right) \xrightarrow{R_2 \leftarrow \frac{1}{2}R_2} \left(\begin{array}{cc|c} 3 & 3 & 7 \\ 0 & 1 & \frac{3}{2} \end{array}\right) \xrightarrow{\substack{R_1 \leftarrow R_1 - 3R_2 \\ R_1 \leftarrow \frac{1}{3}R_1}} \left(\begin{array}{cc|c} 1 & 0 & \frac{5}{6} \\ 0 & 1 & \frac{3}{2} \end{array}\right)$$
よって $a = \dfrac{5}{6},\ b = \dfrac{3}{2}$ であり、最小二乗直線は
$$y = \frac{5}{6} + \frac{3}{2}x$$
となる。このときの当てはめ値と残差 $r = \mathbf{b} - A\hat{x}$ は
$$A\hat{x} = \begin{pmatrix} 5/6 \\ 7/3 \\ 23/6 \end{pmatrix}, \qquad r = \begin{pmatrix} 1 \\ 2 \\ 4 \end{pmatrix} - \begin{pmatrix} 5/6 \\ 7/3 \\ 23/6 \end{pmatrix} = \begin{pmatrix} 1/6 \\ -1/3 \\ 1/6 \end{pmatrix}$$
検算すると、
$$A^{\mathsf T}r = \begin{pmatrix} 1 & 1 & 1 \\ 0 & 1 & 2 \end{pmatrix}\begin{pmatrix} 1/6 \\ -1/3 \\ 1/6 \end{pmatrix} = \begin{pmatrix} \frac{1}{6} - \frac{1}{3} + \frac{1}{6} \\ 0 - \frac{1}{3} + \frac{1}{3} \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix}$$
となり、残差 $r$ は確かに $A$ の2本の列ベクトルと直交している（二乗誤差の和は $\|r\|^2 = \frac{1}{36} + \frac{1}{9} + \frac{1}{36} = \frac{1}{6}$）。
:::
:::

:::exercise{id="q4"} 問4（射影行列と直交補空間）
$\mathbb{R}^3$（標準内積）の部分空間 $W = \operatorname{span}(v_1, v_2)$（ただし $v_1 = \begin{pmatrix} 1 \\ 2 \\ 2 \end{pmatrix},\ v_2 = \begin{pmatrix} 3 \\ 3 \\ 0 \end{pmatrix}$）について、次を求めよ。
1. $W$ の正規直交基底 $\{e_1, e_2\}$ と、直交補空間 $W^\perp$ の正規直交基底 $\{e_3\}$。
2. $W$ への直交射影を表す $3 \times 3$ 行列 $P = e_1 e_1^{\mathsf T} + e_2 e_2^{\mathsf T}$ を求め、$P^2 = P$（べき等性）および $P^{\mathsf T} = P$（対称性）を確かめよ。
3. $v = \begin{pmatrix} 3 \\ 0 \\ 3 \end{pmatrix}$ の $W$ への直交射影 $Pv$ と $W$ までの距離を求めよ。

:::solution
1. **$W$ の直交化**：$u_1 = v_1 = \begin{pmatrix} 1 \\ 2 \\ 2 \end{pmatrix}$ とおくと $\|u_1\|^2 = 1 + 4 + 4 = 9$（$\|u_1\| = 3$）。$\langle v_2, u_1 \rangle = 3 + 6 + 0 = 9$ なので、
   $$u_2 = v_2 - \frac{9}{9}u_1 = \begin{pmatrix} 3 \\ 3 \\ 0 \end{pmatrix} - \begin{pmatrix} 1 \\ 2 \\ 2 \end{pmatrix} = \begin{pmatrix} 2 \\ 1 \\ -2 \end{pmatrix}$$
   $\|u_2\|^2 = 4 + 1 + 4 = 9$（$\|u_2\| = 3$）。よって $W$ の正規直交基底は
   $$e_1 = \frac{1}{3}\begin{pmatrix} 1 \\ 2 \\ 2 \end{pmatrix}, \qquad e_2 = \frac{1}{3}\begin{pmatrix} 2 \\ 1 \\ -2 \end{pmatrix}$$
   **$W^\perp$ の基底**：$x = (x_1, x_2, x_3)^{\mathsf T} \in W^\perp$ は連立方程式 $\begin{cases} x_1 + 2x_2 + 2x_3 = 0 \\ 2x_1 + x_2 - 2x_3 = 0 \end{cases}$ の解である。拡大係数行列を掃き出すと
   $$\begin{pmatrix} 1 & 2 & 2 \\ 2 & 1 & -2 \end{pmatrix} \xrightarrow{R_2 \leftarrow R_2 - 2R_1} \begin{pmatrix} 1 & 2 & 2 \\ 0 & -3 & -6 \end{pmatrix} \xrightarrow{R_2 \leftarrow -\frac{1}{3}R_2} \begin{pmatrix} 1 & 2 & 2 \\ 0 & 1 & 2 \end{pmatrix} \xrightarrow{R_1 \leftarrow R_1 - 2R_2} \begin{pmatrix} 1 & 0 & -2 \\ 0 & 1 & 2 \end{pmatrix}$$
   よって $x_1 = 2x_3,\ x_2 = -2x_3$。$x_3 = 1$ とおいた $u_3 = \begin{pmatrix} 2 \\ -2 \\ 1 \end{pmatrix}$ は $\|u_3\| = 3$ なので、$W^\perp$ の正規直交基底は
   $$e_3 = \frac{1}{3}\begin{pmatrix} 2 \\ -2 \\ 1 \end{pmatrix}$$
   （符号反転した $-e_3$ でもよい。）
2. **射影行列 $P$**：$P = e_1 e_1^{\mathsf T} + e_2 e_2^{\mathsf T}$ を直接計算すると（$I_3 - e_3 e_3^{\mathsf T}$ でも一致する）：
   $$P = \frac{1}{9}\begin{pmatrix} 1 & 2 & 2 \\ 2 & 4 & 4 \\ 2 & 4 & 4 \end{pmatrix} + \frac{1}{9}\begin{pmatrix} 4 & 2 & -4 \\ 2 & 1 & -2 \\ -4 & -2 & 4 \end{pmatrix} = \frac{1}{9}\begin{pmatrix} 5 & 4 & -2 \\ 4 & 5 & 2 \\ -2 & 2 & 8 \end{pmatrix}$$
   明らかに $P^{\mathsf T} = P$ であり、
   $$P^2 = \frac{1}{81}\begin{pmatrix} 5 & 4 & -2 \\ 4 & 5 & 2 \\ -2 & 2 & 8 \end{pmatrix}^2 = \frac{1}{81}\begin{pmatrix} 45 & 36 & -18 \\ 36 & 45 & 18 \\ -18 & 18 & 72 \end{pmatrix} = \frac{1}{9}\begin{pmatrix} 5 & 4 & -2 \\ 4 & 5 & 2 \\ -2 & 2 & 8 \end{pmatrix} = P$$
   （幾何的には「一度 $W$ へ射影した点をもう一度 $W$ へ射影しても動かない」ことを表す。）
3. **$v = (3, 0, 3)^{\mathsf T}$ の射影と距離**：
   $$Pv = \frac{1}{9}\begin{pmatrix} 5 & 4 & -2 \\ 4 & 5 & 2 \\ -2 & 2 & 8 \end{pmatrix}\begin{pmatrix} 3 \\ 0 \\ 3 \end{pmatrix} = \frac{1}{9}\begin{pmatrix} 9 \\ 18 \\ 18 \end{pmatrix} = \begin{pmatrix} 1 \\ 2 \\ 2 \end{pmatrix}$$
   残差は $v - Pv = \begin{pmatrix} 2 \\ -2 \\ 1 \end{pmatrix} = 3e_3 \in W^\perp$、距離は $\|v - Pv\| = \sqrt{4 + 4 + 1} = 3$。
:::
:::

:::exercise{id="q5"} 問5（QR 分解と直交行列）
行列 $A = \begin{pmatrix} 3 & 1 \\ 4 & -2 \end{pmatrix}$ の列ベクトルをグラム＝シュミットで正規直交化し、$A = QR$（$Q$ は直交行列、$R$ は対角成分が正の上三角行列）を求めよ。また $Q^{\mathsf T}Q = I_2$ と $\det Q$ を確かめ、$Q$ が表す幾何的変換を述べよ。

:::solution
$A$ の列を $v_1 = \begin{pmatrix} 3 \\ 4 \end{pmatrix},\ v_2 = \begin{pmatrix} 1 \\ -2 \end{pmatrix}$ とおく。

1. $u_1 = v_1 = \begin{pmatrix} 3 \\ 4 \end{pmatrix}$、$\|u_1\| = \sqrt{9 + 16} = 5$ より $e_1 = \dfrac{1}{5}\begin{pmatrix} 3 \\ 4 \end{pmatrix}$。
2. $\langle v_2, u_1 \rangle = 1\cdot 3 + (-2)\cdot 4 = -5$、$\|u_1\|^2 = 25$ より、
   $$u_2 = v_2 - \frac{-5}{25}u_1 = \begin{pmatrix} 1 \\ -2 \end{pmatrix} + \frac{1}{5}\begin{pmatrix} 3 \\ 4 \end{pmatrix} = \begin{pmatrix} 8/5 \\ -6/5 \end{pmatrix}$$
   $\|u_2\| = \sqrt{\frac{64}{25} + \frac{36}{25}} = \sqrt{4} = 2$ より $e_2 = \dfrac{u_2}{2} = \dfrac{1}{5}\begin{pmatrix} 4 \\ -3 \end{pmatrix}$。
3. したがって $Q = \begin{pmatrix} e_1 & e_2 \end{pmatrix} = \dfrac{1}{5}\begin{pmatrix} 3 & 4 \\ 4 & -3 \end{pmatrix}$。上三角行列 $R = Q^{\mathsf T}A$ の成分は
   $$r_{11} = \langle v_1, e_1 \rangle = 5, \qquad r_{12} = \langle v_2, e_1 \rangle = -1, \qquad r_{22} = \langle v_2, e_2 \rangle = \|u_2\| = 2$$
   よって
   $$Q = \frac{1}{5}\begin{pmatrix} 3 & 4 \\ 4 & -3 \end{pmatrix}, \qquad R = \begin{pmatrix} 5 & -1 \\ 0 & 2 \end{pmatrix}$$
4. **検算**：$QR = \dfrac{1}{5}\begin{pmatrix} 15 & -3+8 \\ 20 & -4-6 \end{pmatrix} = \begin{pmatrix} 3 & 1 \\ 4 & -2 \end{pmatrix} = A$。また $Q^{\mathsf T}Q = \dfrac{1}{25}\begin{pmatrix} 25 & 0 \\ 0 & 25 \end{pmatrix} = I_2$。
5. **行列式と幾何的意味**：$\det Q = \dfrac{3(-3) - 4\cdot 4}{25} = \dfrac{-25}{25} = -1$。$\mathbb{R}^2$ の直交行列で $\det Q = -1$ なので、$Q$ は原点を通る直線（具体的には固有値 $1$ の固有空間である直線 $y = \frac{1}{2}x$）に関する**鏡映**を表す。
:::
:::

:::exercise{id="q6"} 問6（多項式空間の内積と最良1次近似）
実係数2次以下の多項式空間 $P_2$ に積分内積 $\langle p, q \rangle = \int_{-1}^{1} p(x)q(x)\,dx$ を入れる。
1. $p(x) = 1 + x$ と $q(x) = 1 - 3x^2$ が直交することを確かめ、$\|p\|$ と $\|q\|$ を求めよ。
2. $f(x) = x^2$ の部分空間 $W = \operatorname{span}(1, x)$（1次以下の多項式全体）への直交射影 $P_W(f)$（すなわち $\int_{-1}^{1} (x^2 - a - bx)^2 dx$ を最小にする1次式 $a + bx$）と、最小誤差 $\|f - P_W(f)\|$ を求めよ。

:::solution
1. 内積を計算すると、奇関数 $x, -3x^3$ の $[-1, 1]$ 上の積分は $0$ なので
   $$\langle p, q \rangle = \int_{-1}^{1} (1 + x)(1 - 3x^2)\,dx = \int_{-1}^{1} (1 - 3x^2)\,dx = \left[x - x^3\right]_{-1}^{1} = 0$$
   よって $p \perp q$ である。ノルムは
   $$\|p\|^2 = \int_{-1}^{1} (1 + 2x + x^2)\,dx = 2 + \frac{2}{3} = \frac{8}{3} \implies \|p\| = \frac{2\sqrt{6}}{3}$$
   $$\|q\|^2 = \int_{-1}^{1} (1 - 6x^2 + 9x^4)\,dx = 2 - 4 + \frac{18}{5} = \frac{8}{5} \implies \|q\| = \frac{2\sqrt{10}}{5}$$
2. $u_0(x) = 1,\ u_1(x) = x$ は $\langle 1, x \rangle = 0$ より $W$ の直交基底であり、$\|1\|^2 = 2,\ \|x\|^2 = \frac{2}{3}$。$f(x) = x^2$ との内積は $\langle x^2, 1 \rangle = \frac{2}{3},\ \langle x^2, x \rangle = 0$ なので、直交射影は
   $$P_W(x^2) = \frac{\langle x^2, 1 \rangle}{\|1\|^2}\cdot 1 + \frac{\langle x^2, x \rangle}{\|x\|^2}\cdot x = \frac{2/3}{2}\cdot 1 + 0 = \frac{1}{3}$$
   すなわち $[-1, 1]$ 上で $x^2$ を $L^2$ ノルムで最もよく近似する1次式は定数関数 $y = \dfrac{1}{3}$ である。最小誤差は
   $$\|x^2 - P_W(x^2)\| = \sqrt{\int_{-1}^{1} \left(x^2 - \frac{1}{3}\right)^2 dx} = \sqrt{\frac{2}{5} - \frac{4}{9} + \frac{2}{9}} = \sqrt{\frac{8}{45}} = \frac{2\sqrt{10}}{15}$$
:::
:::

:::exercise{id="q7"} 問7（証明と概念：中線定理と内積から誘導されないノルム）
1. 実内積空間 $V$ の任意のベクトル $x, y \in V$ に対して、次の等式（**中線定理／平行四辺形の法則**）を証明せよ。
   $$\|x + y\|^2 + \|x - y\|^2 = 2\|x\|^2 + 2\|y\|^2$$
2. $\mathbb{R}^2$ 上で $\|x\|_1 := |x_1| + |x_2|$（マンハッタンノルム）を考える。$\|\cdot\|_1$ が上の等式を満たさない具体的な2本のベクトル $x, y \in \mathbb{R}^2$ を挙げ、$\|\cdot\|_1$ はどのような実内積からも誘導されない（$\|x\|_1 = \sqrt{\langle x, x \rangle}$ となる実内積 $\langle \cdot, \cdot \rangle$ は存在しない）ことを示せ。

:::solution
1. **証明**：内積の双線形性と対称性より、
   $$\|x + y\|^2 = \langle x + y, x + y \rangle = \|x\|^2 + 2\langle x, y \rangle + \|y\|^2$$
   $$\|x - y\|^2 = \langle x - y, x - y \rangle = \|x\|^2 - 2\langle x, y \rangle + \|y\|^2$$
   辺々を足し合わせると交差項 $\pm 2\langle x, y \rangle$ が打ち消し合い、
   $$\|x + y\|^2 + \|x - y\|^2 = 2\|x\|^2 + 2\|y\|^2$$
   が成り立つ。∎
2. **反例**：$x = \begin{pmatrix} 1 \\ 0 \end{pmatrix},\ y = \begin{pmatrix} 0 \\ 1 \end{pmatrix}$ とおく。このとき $\|x\|_1 = 1,\ \|y\|_1 = 1$、また $x + y = \begin{pmatrix} 1 \\ 1 \end{pmatrix},\ x - y = \begin{pmatrix} 1 \\ -1 \end{pmatrix}$ より $\|x + y\|_1 = 2,\ \|x - y\|_1 = 2$。したがって
   $$\text{左辺} = \|x + y\|_1^2 + \|x - y\|_1^2 = 2^2 + 2^2 = 8, \qquad \text{右辺} = 2\|x\|_1^2 + 2\|y\|_1^2 = 2\cdot 1^2 + 2\cdot 1^2 = 4$$
   となり $8 \neq 4$。もし $\|\cdot\|_1$ がある実内積から誘導されるなら (1) の中線定理をすべての $x, y$ で満たさなければならないから、背理法により $\|\cdot\|_1$ を誘導する実内積は存在しない。∎
:::
:::

## 10. 関連する知識ノード

- 線型代数の教材：前回 [第10回 固有値・固有ベクトルと対角化](text:la_10_eigen_diagonalization)／次回 [第12回 対称行列のスペクトル定理と二次形式](text:la_12_spectral_quadratic_form)。
- 前提：[ベクトル空間・基底・次元](node:vector_space_basis) — 一次独立・基底・和空間の次元公式。第06a回の「一次独立と直交は別物」を本章で厳密に回収しました。
- 前提：[核・像と次元定理](node:kernel_image_rank) — 列空間 $\operatorname{Im} A$ と連立方程式の可解性。最小二乗法は $\operatorname{Im} A$ への直交射影として定式化されます。
- 前提：[行列と線形写像・逆行列](node:linear_algebra_matrix) — 転置の性質と正則性の同値条件（$A^{\mathsf T}A$ の正則性）。
- 前提：[行列式](node:determinant) — 積公式と転置不変性から直交行列の $\det Q = \pm 1$ を導きました。
- 関連：[極値・陰関数定理・ラグランジュの未定乗数法](node:extrema_lagrange)（[学習テキスト](text:calc_09_extrema_lagrange)） — 最小二乗法や平面への最短距離を多変数の最適化問題として解く別ルート。
- 発展：[直交性とフーリエ級数](node:fourier_series) — 積分内積による直交展開の無限次元への広がり。
- 関連：[内積・外積とスカラー三重積](node:va_vector_products) — $\mathbb{R}^3$ の幾何的な内積・外積と法線ベクトル。
- 次の回：[固有値・対角化とスペクトル定理（二次形式）](node:eigen_quadratic_form) — 次回 第12回「対称行列のスペクトル定理と二次形式」で、第10回の固有ベクトル $(1, 1)^{\mathsf T}, (1, -1)^{\mathsf T}$ が直交していた理由がついに解明されます。

:::note 第11回のまとめ
[▶ 後編 5:25 から見る](video:linear_algebra_11_2@5:25)

- **実内積とノルム**：対称性・線形性・正値性の3公理から、コーシー＝シュワルツの不等式・三角不等式・角度が定まる（多項式空間の積分内積にも同じ幾何が入る）。
- **直交と一次独立**：非零の直交系は必ず一次独立（逆は不成立）。正規直交基底なら座標が $\langle v, e_i \rangle$ だけで求まり、グラム＝シュミットの直交化法で必ず構成できる。
- **直交補空間と最良近似**：$V = W \oplus W^\perp$、直交射影 $P_W(v)$ が $W$ 内の唯一の最良近似を与える（ピタゴラスの定理）。
- **最小二乗法と直交行列**：$Ax = b$ の最良近似解は正規方程式 $A^{\mathsf T}Ax = A^{\mathsf T}b$ の解。直交行列 $Q^{\mathsf T}Q = I$ は内積・長さ・角度を保ち、$\det Q = \pm 1$ を満たす。
:::
