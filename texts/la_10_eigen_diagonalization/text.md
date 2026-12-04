行列 $A$ が表す線形変換は、標準基底で見ると成分どうしが複雑に混ざり合って見えます。しかし、変換によって**向きが変わらずに定数倍だけされる特別な方向**（**固有ベクトル**）を基底に選ぶと、その表現行列は対角成分だけが残る**対角行列**になります。第08回で学んだ基底変換 $P^{-1}AP$ と、第09回で学んだ行列式 $\det(tI-A)=0$ を結びつけ、「どの行列が対角化できるか」を完全に判定し、行列のべき乗 $A^n$ やフィボナッチ数列の一般項へ応用する——それがこの回の主題です。

このテキストは講義動画（前編・後編）の内容を、動画を見なくても独立して読めるように再構成したものです。各節や例題・証明に置いた「▶」リンクから、動画の対応する場面へ移動できます。

## 1. 学習目的

この章を終えたとき、次のことができるようになるのが目標です。

1. **固有値**・**固有ベクトル**・**固有空間**を定義でき、特性方程式 $\det(tI-A)=0$ と掃き出し法から固有値および固有空間の基底を求められる。
2. 相似な行列の特性多項式が一致することを証明し、**トレースが固有値の和**、**行列式が固有値の積**になることを説明できる。
3. **相異なる固有値に属する固有ベクトルの一次独立性**を数学的帰納法で証明できる。
4. **代数的重複度**と**幾何的重複度**を区別し、不等式 $1 \le \dim V(\lambda) \le m_a(\lambda)$ をブロック上三角化によって証明できる。
5. **対角化可能の判定定理**を用いて、$2\times 2$・$3\times 3$ 行列が体 $K$（$\mathbb{R}$ または $\mathbb{C}$）上で対角化可能かを判定し、可能な場合に $P^{-1}AP=D$ を構成できる。
6. 対角化を使って行列のべき乗 $A^n = PD^nP^{-1}$ を計算し、**フィボナッチ数列の一般項**（ビネの公式）などに応用できる。

:::note 講義動画との対応
- 前編（定義・特性多項式・相似不変性・独立性・重複度・判定定理）：[▶ 前編 0:07 から見る](video:linear_algebra_10_1@0:07)
- 後編（4つの典型例・行列のべき乗とフィボナッチ数列・確認問題）：[▶ 後編 0:06 から見る](video:linear_algebra_10_2@0:06)
:::

## 2. 前提知識

この章では、第01〜09回の知識を総動員します。あやふやな点があれば、リンク先の知識ノードを先に確認してください。

- **表現行列と基底変換**（[表現行列と基底変換](node:change_of_basis)、第08回）：基底変換行列 $P$ による表現行列の変換公式 $B = P^{-1}AP$、相似の定義、および相似不変量（階数・トレース・行列式）。
- **行列式**（[行列式](node:determinant)、第09回）：積公式 $\det(AB) = \det A\,\det B$、正則性の判定
  $$\det A \neq 0 \iff A \text{ は正則}$$
  多重線形性・転置不変性 $\det(A^{\mathsf{T}})=\det A$、およびブロック三角行列の行列式 $\det\begin{pmatrix} X & Y \\ O & Z \end{pmatrix} = (\det X)(\det Z)$。
- **核・像と次元定理**（[核・像と次元定理](node:kernel_image_rank)、第07回）：$n$ 次正方行列 $B$ に対し $\operatorname{Ker} B = \{v \in K^n \mid Bv = 0\}$ は部分空間であり、
  $$\dim \operatorname{Ker} B = n - \operatorname{rank} B$$
- **一次独立・基底・次元**（[ベクトル空間・基底・次元](node:vector_space_basis)、第05・06回）：一次独立の定義、部分空間の基底を全体の基底に延長する定理（基底の延長）。
- **連立一次方程式の掃き出し法と正則性**（[ベクトル・線形結合と連立一次方程式](node:la_vectors_linear_systems)・[行列と線形写像・逆行列](node:linear_algebra_matrix)、第02・04回）：同次連立一次方程式 $(A-\lambda I)v = 0$ の解空間の求め方、$P$ が正則 $\iff P$ の列ベクトルが $K^n$ の基底をなす。

## 3. 具体例：第08回の主例を「向きが変わらない方向」から見る

[▶ 前編 0:32 から見る](video:linear_algebra_10_1@0:32)

定義に進む前に、第08回でも登場した $2\times 2$ 行列

$$A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$$

が平面 $\mathbb{R}^2$ のベクトルをどう動かすかを見てみましょう。

標準基底 $e_1 = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$、$e_2 = \begin{pmatrix} 0 \\ 1 \end{pmatrix}$ に $A$ を掛けると

$$Ae_1 = \begin{pmatrix} 2 \\ 1 \end{pmatrix}, \qquad Ae_2 = \begin{pmatrix} 1 \\ 2 \end{pmatrix}$$

となり、どちらも元の軸から傾いて向きが変わってしまいます。ところが、斜め $45^\circ$ の2つのベクトル $v_1 = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$、$v_2 = \begin{pmatrix} 1 \\ -1 \end{pmatrix}$ に $A$ を掛けると

$$Av_1 = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}\begin{pmatrix} 1 \\ 1 \end{pmatrix} = \begin{pmatrix} 3 \\ 3 \end{pmatrix} = 3v_1, \qquad Av_2 = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}\begin{pmatrix} 1 \\ -1 \end{pmatrix} = \begin{pmatrix} 1 \\ -1 \end{pmatrix} = 1\cdot v_2$$

となります。$v_1$ は同じ直線上を **3倍** に伸び、$v_2$ は **1倍**（そのまま）に保たれます。向きが変わらないこの2本を列に並べた基底変換行列

$$P = \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}, \qquad P^{-1} = \frac{1}{2}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$$

をとると、新しい基底 $\{v_1, v_2\}$ での $A$ の表現行列は

$$P^{-1}AP = \frac{1}{2}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}\begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix} = \frac{1}{2}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}\begin{pmatrix} 3 & 1 \\ 3 & -1 \end{pmatrix} = \begin{pmatrix} 3 & 0 \\ 0 & 1 \end{pmatrix}$$

というきれいな**対角行列**になります。

対角化できると何が嬉しいのでしょうか。たとえば $A^{10}$ を直接計算するには行列の積を繰り返す必要がありますが、$A = PDP^{-1}$（$D = \operatorname{diag}(3, 1)$）を使えば $A^{10} = PD^{10}P^{-1}$ となり、$3^{10} = 59049$ から一息に

$$A^{10} = \frac{1}{2}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}\begin{pmatrix} 3^{10} & 0 \\ 0 & 1^{10} \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix} = \frac{1}{2}\begin{pmatrix} 3^{10}+1 & 3^{10}-1 \\ 3^{10}-1 & 3^{10}+1 \end{pmatrix} = \begin{pmatrix} 29525 & 29524 \\ 29524 & 29525 \end{pmatrix}$$

と求まります。

ここで自然に2つの疑問が生まれます。

1. 上の $v_1, v_2$ や倍率 $3, 1$ を、当てずっぽうではなく**系統的に見つける方法**はあるか。
2. どんな正方行列でも、このように対角行列にできるのか。できないとしたら何が障害になるのか。

第4〜6節で、これらに完全な答えを与えます。

## 4. 定義・基本概念

以下では体 $K$（主に実数体 $\mathbb{R}$ または複素数体 $\mathbb{C}$）上の $n$ 次正方行列 $A \in M_n(K)$ を考えます。

### 4.1 固有値・固有ベクトル・固有空間

[▶ 前編 0:41 から見る](video:linear_algebra_10_1@0:41)

:::definition 固有値と固有ベクトル
$n$ 次正方行列 $A \in M_n(K)$ に対して、スカラー $\lambda \in K$ と**零でない**列ベクトル $v \in K^n$（$v \neq 0$）が

$$Av = \lambda v$$

を満たすとき、$\lambda$ を $A$ の**固有値**（eigenvalue）、$v$ を固有値 $\lambda$ に属する**固有ベクトル**（eigenvector）という。
:::

:::warning 固有ベクトルに $0$ を含めない理由
[▶ 前編 0:55 から見る](video:linear_algebra_10_1@0:55)

もし $v = 0$ を固有ベクトルとして許してしまうと、どんなスカラー $\lambda \in K$ を選んでも $A\cdot 0 = 0 = \lambda\cdot 0$ が成り立ってしまい、すべてのスカラーが固有値になって意味を失います。そのため、固有ベクトルの定義には必ず **$v \neq 0$** を課します。
:::

一方、特定の固有値 $\lambda$ に属する固有ベクトル全体に零ベクトル $0$ を付け加えると、和とスカラー倍で閉じた部分空間になります。

:::definition 固有空間
[▶ 前編 1:05 から見る](video:linear_algebra_10_1@1:05)

$A \in M_n(K)$ と $\lambda \in K$ に対し、

$$V(\lambda) = \{ v \in K^n \mid Av = \lambda v \} = \operatorname{Ker}(A - \lambda I)$$

とおく。$\lambda$ が $A$ の固有値であるとき、部分空間 $V(\lambda)$ を固有値 $\lambda$ に属する**固有空間**（eigenspace）という。
:::

- $V(\lambda) = \operatorname{Ker}(A - \lambda I)$ は、同次連立一次方程式 $(A-\lambda I)v = 0$ の解空間（第07回）なので、必ず $0$ を含む $K^n$ の部分空間です。
- **固有ベクトル**は $V(\lambda) \setminus \{0\}$ の元、**固有空間**は $0$ を含む部分空間 $V(\lambda)$、という区別を押さえてください。
- $v$ が固有値 $\lambda$ に属する固有ベクトルなら、任意の $c \in K \setminus \{0\}$ に対して $A(cv) = c(Av) = \lambda(cv)$ なので $cv$ も固有ベクトルです。たとえば第3節の $A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$ では、$V(3) = \operatorname{span}\{(1,1)^{\mathsf{T}}\}$、$V(1) = \operatorname{span}\{(1,-1)^{\mathsf{T}}\}$ であり、$(2,2)^{\mathsf{T}}$ や $(-1,1)^{\mathsf{T}}$ も固有ベクトルです。

### 4.2 特性方程式と特性多項式

[▶ 前編 1:22 から見る](video:linear_algebra_10_1@1:22)

固有値 $\lambda$ を系統的に求めるために、定義式を同値変形します。

$$\begin{aligned}
\lambda \text{ が } A \text{ の固有値} &\iff Av = \lambda v \text{ を満たす } v \neq 0 \text{ が存在} \\
&\iff (A - \lambda I)v = 0 \text{ が非自明解をもつ} \\
&\iff A - \lambda I \text{ が正則でない} \qquad (\text{第04回}) \\
&\iff \det(A - \lambda I) = 0 \qquad (\text{第09回})
\end{aligned}$$

これによって、固有値を求める問題が多項式方程式を解く問題に帰着されます。

:::definition 特性多項式と特性方程式
[▶ 前編 1:44 から見る](video:linear_algebra_10_1@1:44)

$n$ 次正方行列 $A \in M_n(K)$ に対して、変数 $t$ の $n$ 次多項式

$$\chi_A(t) = \det(tI - A) = t^n - (\operatorname{tr} A)t^{n-1} + \cdots + (-1)^n \det A$$

を $A$ の**特性多項式**（固有多項式、characteristic polynomial）といい、方程式 $\chi_A(\lambda) = 0$（または $\det(A - \lambda I) = 0$）を $A$ の**特性方程式**（固有方程式）という。$A$ の（体 $K$ における）固有値は、$\chi_A(t) = 0$ の $K$ 内の根全体と一致する。
:::

:::note 符号の流儀：$\det(tI - A)$ と $\det(A - \lambda I)$
教科書によって特性多項式を $\det(tI - A)$ と定義する流儀と $\det(A - tI)$ と定義する流儀があります。行列式の多重線形性より

$$\det(tI - A) = \det\bigl(-(A - tI)\bigr) = (-1)^n \det(A - tI)$$

と $(-1)^n$ 倍の違いしかなく、**方程式 $= 0$ の根（固有値）と重複度はまったく同じ**です。$\det(tI - A)$ は最高次 $t^n$ の係数が常に $+1$（モニック）になるため、多項式の因数分解や係数比較が扱いやすいという利点があります。このテキストでは講義に合わせて $\chi_A(t) = \det(tI - A)$ を用います。
:::

### 4.3 代数的重複度と幾何的重複度

[▶ 前編 3:19 から見る](video:linear_algebra_10_1@3:19)

特性多項式が重根をもつとき、同じ固有値に対して「多項式の重複度」と「固有空間の次元」の2つの量を区別して比べる必要があります。

:::definition 代数的重複度と幾何的重複度
$A \in M_n(K)$ の固有値 $\lambda \in K$ に対して、次の2つの自然数を定義する。

- **代数的重複度** $m_a(\lambda)$：特性多項式 $\chi_A(t)$ が $(t - \lambda)$ で割り切れる最大回数（すなわち $\chi_A(t) = (t - \lambda)^{m_a(\lambda)} q(t)$、$q(\lambda) \neq 0$ となる整数 $m_a(\lambda) \ge 1$）。
- **幾何的重複度** $m_g(\lambda)$：固有空間の次元 $\dim V(\lambda) = \dim \operatorname{Ker}(A - \lambda I) = n - \operatorname{rank}(A - \lambda I)$。
:::

### 4.4 対角化可能性

:::definition 行列の対角化可能（体 $K$ 上）
$n$ 次正方行列 $A \in M_n(K)$ に対して、正則行列 $P \in M_n(K)$ と対角行列 $D = \operatorname{diag}(\lambda_1, \dots, \lambda_n) \in M_n(K)$ が存在して

$$P^{-1}AP = D$$

を満たすとき、$A$ は**体 $K$ 上で対角化可能**（diagonalizable over $K$）であるといい、このような $P$ と $D$ を求めることを $A$ を**対角化する**という。
:::

ここで「どの体 $K$ の上で考えているか」（$P$ と $D$ の成分を実数に限るのか、複素数まで許すのか）が本質的に効いてきます。後の例(d)（回転行列）でその違いを具体的に確認します。

## 5. 定理・公式

### 5.1 特性多項式の相似不変性とトレース・行列式（第08回の回収）

[▶ 前編 1:58 から見る](video:linear_algebra_10_1@1:58)

:::theorem 特性多項式の相似不変性とトレース・行列式
$A, B \in M_n(K)$ が相似（ある正則行列 $P \in M_n(K)$ により $B = P^{-1}AP$）ならば、

$$\chi_B(t) = \chi_A(t)$$

が成り立つ。したがって、相似な行列は同じ固有値（と代数的重複度）をもつ。さらに $\chi_A(t)$ が $K$ 上で一次式の積 $\chi_A(t) = \prod_{i=1}^n (t - \lambda_i)$（重複を込めて $\lambda_1, \dots, \lambda_n \in K$）に分解するとき、

$$\operatorname{tr} A = \sum_{i=1}^n \lambda_i, \qquad \det A = \prod_{i=1}^n \lambda_i$$

が成り立つ。[▶ 前編 2:21 から見る](video:linear_algebra_10_1@2:21)
:::

- **幾何的な意味**：第08回で学んだとおり、同じ線形変換 $f: V \to V$ を異なる基底で表した2つの表現行列は相似です。特性多項式と固有値が相似不変であることは、**固有値が基底の選び方によらない「線形変換そのものの量」である**ことを意味します。
- **第08回の回収**：第08回で予告した「なぜ $\operatorname{tr} A$ と $\det A$ が相似不変なのか」が、$\chi_A(t)$ の係数——すなわち**固有値の和**と**固有値の積**——として一つにつながります（複素数体 $\mathbb{C}$ まで広げれば代数学の基本定理により $\chi_A(t)$ は必ず一次式に分解するので、任意の実行列・複素行列で成り立ちます）。
- **計算ミス防止の検算ルール**：固有値を求めたら、必ず「**和 ＝ 対角成分の和（$\operatorname{tr} A$）**」「**積 ＝ $\det A$**」を確かめる習慣をつけると、因数分解の誤りを即座に見つけられます。

### 5.2 相異なる固有値に属する固有ベクトルの一次独立性

[▶ 前編 2:42 から見る](video:linear_algebra_10_1@2:42)

:::theorem 相異なる固有値の固有ベクトルの一次独立性
$A \in M_n(K)$ の相異なる固有値 $\lambda_1, \dots, \lambda_k$ に対して、それぞれに属する固有ベクトル $v_1 \in V(\lambda_1)\setminus\{0\}, \dots, v_k \in V(\lambda_k)\setminus\{0\}$ は一次独立である。
:::

この定理を各固有空間の基底に拡張した次の形が、対角化の判定定理の直接の鍵になります。

:::theorem 異なる固有空間の基底を合わせた組の一次独立性
$A \in M_n(K)$ の相異なる固有値 $\lambda_1, \dots, \lambda_k$ に対し、各固有空間 $V(\lambda_i)$ の基底を $\mathcal{B}_i$ とする。このとき、これらをすべて合わせたベクトルの組 $\mathcal{B}_1 \cup \cdots \cup \mathcal{B}_k$ は一次独立である。
:::

### 5.3 重複度の不等式

:::theorem 幾何的重複度と代数的重複度の不等式
$A \in M_n(K)$ の任意の固有値 $\lambda \in K$ について、

$$1 \le \dim V(\lambda) \le m_a(\lambda)$$

（すなわち $1 \le \text{幾何的重複度} \le \text{代数的重複度}$）が成り立つ。
:::

固有空間の次元は、特性多項式の根としての重複度を**決して超えることができません**。特に $m_a(\lambda) = 1$（単根）ならば、挟み撃ちにより自動的に $\dim V(\lambda) = 1$ が確定します。

### 5.4 対角化可能の判定定理と十分条件

[▶ 前編 4:02 から見る](video:linear_algebra_10_1@4:02)

:::theorem 対角化可能の判定定理
$n$ 次正方行列 $A \in M_n(K)$ について、次の3条件は同値である。

1. $A$ は体 $K$ 上で対角化可能である（ある正則行列 $P \in M_n(K)$ と対角行列 $D \in M_n(K)$ が存在して $P^{-1}AP = D$）。
2. $A$ の固有ベクトルからなる $K^n$ の基底が存在する。
3. 特性多項式 $\chi_A(t)$ が $K$ 上で一次式の積 $\chi_A(t) = \prod_{j=1}^k (t - \lambda_j)^{m_a(\lambda_j)}$（$\lambda_1, \dots, \lambda_k \in K$ は相異なる）に分解し、かつすべての $j = 1, \dots, k$ について
   $$\dim V(\lambda_j) = m_a(\lambda_j) \qquad (\text{幾何的重複度} = \text{代数的重複度})$$
   が成り立つ。
:::

系として、よく使われる簡便な十分条件が即座に従います。

:::theorem 系：相異なる $n$ 個の固有値（十分条件）
[▶ 前編 4:47 から見る](video:linear_algebra_10_1@4:47)

$n$ 次正方行列 $A \in M_n(K)$ が体 $K$ 内に相異なる $n$ 個の固有値をもつならば、$A$ は $K$ 上で対角化可能である。
:::

:::warning 「相異なる $n$ 個の固有値」は十分条件であり、必要条件ではない
固有値に重複があるからといって「対角化できない」とは限りません。もっとも単純な反例は単位行列 $I_n$ です。$\chi_{I_n}(t) = (t-1)^n$ で固有値は $\lambda = 1$ のみですが、$V(1) = K^n$ なので $\dim V(1) = n = m_a(1)$ となり、すでに対角化されています。重複固有値があるときは、必ず「**$\dim V(\lambda) = m_a(\lambda)$ かどうか**」を直接確かめる必要があります。
:::

### 5.5 対角化の計算手順と4つの典型例

判定定理から、具体的な行列 $A \in M_n(K)$ を対角化する手順は次の4段階に整理できます。

1. **特性多項式を因数分解する**：$\chi_A(t) = \det(tI - A)$ を計算し、$K$ 上で一次式の積に分解できるか調べる（和が $\operatorname{tr} A$、積が $\det A$ か検算する）。分解できなければ $K$ 上では対角化不可能。
2. **各固有値の固有空間を求める**：各固有値 $\lambda_j$ について $(A - \lambda_j I)v = 0$ を掃き出し法で解き、$V(\lambda_j)$ の基底と次元 $\dim V(\lambda_j)$ を求める。1つでも $\dim V(\lambda_j) < m_a(\lambda_j)$ なら対角化不可能。
3. **$P$ と $D$ を並べる**：すべての固有空間の基底を合わせて得た $n$ 本の固有ベクトルを列に並べて $P = \begin{pmatrix} v_1 & \cdots & v_n \end{pmatrix}$ とし、対応する固有値を**同じ順序で**対角成分に並べて $D = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$ とする。
4. **検算する**：$AP = PD$（または $P^{-1}AP = D$）を確かめる。

:::warning $P$ の列の順序と $D$ の対角成分の順序をそろえる
$P$ の第 $j$ 列が固有値 $\lambda_j$ に属する固有ベクトルであるとき、$P^{-1}AP$ の $(j, j)$ 成分が $\lambda_j$ になります。$P$ の列を入れ替えれば $D$ の対角成分も同じように入れ替わります。また、各固有ベクトルを0でない定数倍したり、2次元以上の固有空間で別の基底を選んだりしても別の正則行列 $P$ が得られるため、対角化行列 $P$ は一意ではありません。
:::

以下の4つの例は、対角化の成否と体 $K$ の違いを網羅する典型パターンです。

:::example 例(a)：第08回の主例 $A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$ の対角化（相異なる固有値）
[▶ 後編 0:06 から見る](video:linear_algebra_10_2@0:06)

特性多項式は

$$\chi_A(t) = \det\begin{pmatrix} t-2 & -1 \\ -1 & t-2 \end{pmatrix} = (t-2)^2 - 1 = t^2 - 4t + 3 = (t-1)(t-3)$$

よって固有値は $\lambda = 3, 1$（和 $3+1 = 4 = \operatorname{tr} A$、積 $3\cdot 1 = 3 = \det A$）。相異なる2つの固有値をもつので $\mathbb{R}$ 上で対角化可能です。

- $\lambda = 3$ のとき：
  $$A - 3I = \begin{pmatrix} -1 & 1 \\ 1 & -1 \end{pmatrix} \xrightarrow{\text{行基本変形}} \begin{pmatrix} 1 & -1 \\ 0 & 0 \end{pmatrix}$$
  より $x - y = 0$。よって $V(3) = \operatorname{span}\!\left\{\begin{pmatrix} 1 \\ 1 \end{pmatrix}\right\}$。
- $\lambda = 1$ のとき：
  $$A - I = \begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix} \xrightarrow{\text{行基本変形}} \begin{pmatrix} 1 & 1 \\ 0 & 0 \end{pmatrix}$$
  より $x + y = 0$。よって $V(1) = \operatorname{span}\!\left\{\begin{pmatrix} 1 \\ -1 \end{pmatrix}\right\}$。

したがって $P = \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$ とおくと $P^{-1}AP = \begin{pmatrix} 3 & 0 \\ 0 & 1 \end{pmatrix}$ となります。第08回で与えた基底 $(1,1)^{\mathsf{T}}, (1,-1)^{\mathsf{T}}$ の正体は、まさに $A$ の固有ベクトルでした。
:::

:::example 例(b)：重複固有値でも対角化できる例（$3\times 3$ 行列 $C$）
[▶ 後編 0:44 から見る](video:linear_algebra_10_2@0:44)

下三角行列

$$C = \begin{pmatrix} 2 & 0 & 0 \\ 0 & 2 & 0 \\ 1 & 0 & 3 \end{pmatrix}$$

の特性多項式は、三角行列の行列式が対角成分の積であることより

$$\chi_C(t) = \det\begin{pmatrix} t-2 & 0 & 0 \\ 0 & t-2 & 0 \\ -1 & 0 & t-3 \end{pmatrix} = (t-2)^2(t-3)$$

となります（和 $2+2+3 = 7 = \operatorname{tr} C$、積 $2\cdot 2\cdot 3 = 12 = \det C$）。固有値は $\lambda = 2$（$m_a(2) = 2$）と $\lambda = 3$（$m_a(3) = 1$）です。

- $\lambda = 2$ のとき：
  $$C - 2I = \begin{pmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \\ 1 & 0 & 1 \end{pmatrix} \xrightarrow{\text{行の入れ替え}} \begin{pmatrix} 1 & 0 & 1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}$$
  階数が $\operatorname{rank}(C-2I) = 1$ なので、次元定理より $\dim V(2) = 3 - 1 = 2 = m_a(2)$ です。方程式は $x + z = 0$（$y$ は自由変数）なので、基底として $v_1 = \begin{pmatrix} 1 \\ 0 \\ -1 \end{pmatrix}$、$v_2 = \begin{pmatrix} 0 \\ 1 \\ 0 \end{pmatrix}$ がとれます。
- $\lambda = 3$ のとき：
  $$C - 3I = \begin{pmatrix} -1 & 0 & 0 \\ 0 & -1 & 0 \\ 1 & 0 & 0 \end{pmatrix} \xrightarrow{\text{行基本変形}} \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 0 \end{pmatrix}$$
  より $x = 0, y = 0$（$z$ は自由変数）なので、$V(3) = \operatorname{span}\!\left\{\begin{pmatrix} 0 \\ 0 \\ 1 \end{pmatrix}\right\}$、$\dim V(3) = 1 = m_a(3)$。

すべての固有値で幾何的重複度 ＝ 代数的重複度となるので対角化可能であり、

$$P = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ -1 & 0 & 1 \end{pmatrix}, \qquad P^{-1} = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 1 & 0 & 1 \end{pmatrix}$$

とおくと $P^{-1}CP = \begin{pmatrix} 2 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 3 \end{pmatrix}$ となります。
:::

:::example 例(c)：対角化できない例（せん断行列 $J$）
[▶ 後編 1:22 から見る](video:linear_algebra_10_2@1:22)

上三角行列（水平方向のせん断変換）

$$J = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$$

の特性多項式は $\chi_J(t) = (t-1)^2$ で、固有値は $\lambda = 1$（$m_a(1) = 2$）のみです。ところが

$$J - I = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$$

はすでに簡約階段形で $\operatorname{rank}(J-I) = 1$、方程式は $y = 0$ のみです。したがって

$$V(1) = \operatorname{span}\!\left\{\begin{pmatrix} 1 \\ 0 \end{pmatrix}\right\}, \qquad \dim V(1) = 1 < 2 = m_a(1)$$

となり、判定定理より $J$ は $\mathbb{R}$ 上でも $\mathbb{C}$ 上でも**対角化不可能**です。幾何的には、せん断変換では $x$ 軸方向しか向きが保たれず、平面全体を張る2本の一次独立な固有ベクトルを作れません。
:::

:::example 例(d)：回転行列 $R(\theta)$ と体 $K$ への依存性
[▶ 後編 1:55 から見る](video:linear_algebra_10_2@1:55)

原点まわりの角 $\theta$（$0 < \theta < \pi$）の回転行列

$$R(\theta) = \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}$$

の特性多項式は

$$\chi_{R(\theta)}(t) = (t - \cos\theta)^2 + \sin^2\theta = t^2 - 2(\cos\theta)t + 1$$

です。判別式は $4\cos^2\theta - 4 = -4\sin^2\theta < 0$（$0 < \theta < \pi$ で $\sin\theta > 0$）なので、実根がありません。

- **$\mathbb{R}$ 上（実数の範囲）**：実固有値が存在せず $\chi_{R(\theta)}(t)$ は一次式に分解しないため、**対角化不可能**です。実際、$0 < \theta < \pi$ の回転で向きが変わらない0でない実ベクトルはありません。
- **$\mathbb{C}$ 上（複素数の範囲）**：[▶ 後編 2:17 から見る](video:linear_algebra_10_2@2:17) 解の公式とオイラーの公式より、2つの相異なる複素固有値
  $$\lambda_+ = \cos\theta + i\sin\theta = e^{i\theta}, \qquad \lambda_- = \cos\theta - i\sin\theta = e^{-i\theta}$$
  をもちます。$\lambda_+$ に対しては
  $$R(\theta) - e^{i\theta}I = \begin{pmatrix} -i\sin\theta & -\sin\theta \\ \sin\theta & -i\sin\theta \end{pmatrix} \xrightarrow{\text{行基本変形}} \begin{pmatrix} 1 & -i \\ 0 & 0 \end{pmatrix}$$
  より $x - iy = 0$、すなわち $v_+ = \begin{pmatrix} 1 \\ -i \end{pmatrix}$ が固有ベクトルです（$R(\theta)\begin{pmatrix} 1 \\ -i \end{pmatrix} = \begin{pmatrix} \cos\theta + i\sin\theta \\ \sin\theta - i\cos\theta \end{pmatrix} = e^{i\theta}\begin{pmatrix} 1 \\ -i \end{pmatrix}$）。同様に $\lambda_- = e^{-i\theta}$ の固有ベクトルは $v_- = \begin{pmatrix} 1 \\ i \end{pmatrix}$ です。よって
  $$P = \begin{pmatrix} 1 & 1 \\ -i & i \end{pmatrix}, \qquad P^{-1} = \frac{1}{2}\begin{pmatrix} 1 & i \\ 1 & -i \end{pmatrix}$$
  により $P^{-1}R(\theta)P = \begin{pmatrix} e^{i\theta} & 0 \\ 0 & e^{-i\theta} \end{pmatrix}$ と**$\mathbb{C}$ 上では対角化可能**になります。
:::

4つの例を一覧にまとめると、対角化可能性の全体像が見通せます。

| 例 | 行列 | 特性多項式 | 固有値と重複度 $(m_a, m_g)$ | $\mathbb{R}$ 上 | $\mathbb{C}$ 上 |
|---|---|---|---|---|---|
| (a) | $\begin{pmatrix}2&1\\1&2\end{pmatrix}$ | $(t-1)(t-3)$ | $3:(1,1),\ 1:(1,1)$ | 可 | 可 |
| (b) | $\begin{pmatrix}2&0&0\\0&2&0\\1&0&3\end{pmatrix}$ | $(t-2)^2(t-3)$ | $2:(2,2),\ 3:(1,1)$ | 可 | 可 |
| (c) | $\begin{pmatrix}1&1\\0&1\end{pmatrix}$ | $(t-1)^2$ | $1:(2,1)$（$m_g < m_a$） | 不可 | 不可 |
| (d) | $R(\theta)$（$0<\theta<\pi$） | $t^2-2(\cos\theta)t+1$ | $e^{\pm i\theta}:(1,1)$（複素） | 不可 | 可 |

## 6. 導出・証明

講義で扱った主要な定理の証明をすべて丁寧に記します。

### 6.1 特性多項式の相似不変性とトレース・行列式

[▶ 前編 1:58 から見る](video:linear_algebra_10_1@1:58)

:::proof 相似不変性と係数比較
**1. 相似不変性**：$B = P^{-1}AP$（$P$ は正則）とする。単位行列 $I = P^{-1}IP$ に注意し、行列式の積公式（第09回）を用いると

$$\begin{aligned}
\chi_B(t) &= \det(tI - P^{-1}AP) = \det\bigl(P^{-1}(tI - A)P\bigr) \\
&= (\det P^{-1})\det(tI - A)(\det P) = \det(tI - A) = \chi_A(t)
\end{aligned}$$

（$\det P^{-1} = (\det P)^{-1}$ を用いた）。よって相似な行列は特性多項式が一致する。

**2. $\chi_A(t)$ の $t^{n-1}$ の係数と定数項**：ライプニッツの公式（第09回）より

$$\chi_A(t) = \det(tI - A) = \sum_{\sigma \in S_n} \operatorname{sgn}(\sigma) \prod_{i=1}^n \bigl(t\delta_{i,\sigma(i)} - a_{i,\sigma(i)}\bigr)$$

恒等置換 $\sigma = \mathrm{id}$ 以外の置換 $\sigma$ は少なくとも2つの添字を動かすので、対角成分 $(t - a_{ii})$ を高々 $n-2$ 個しか含まず、$t$ の次数は $n-2$ 以下である。したがって $t^n$ と $t^{n-1}$ の項はすべて $\sigma = \mathrm{id}$ の積 $\prod_{i=1}^n (t - a_{ii}) = t^n - \left(\sum_{i=1}^n a_{ii}\right)t^{n-1} + \cdots$ から生じ、$t^{n-1}$ の係数は $-\operatorname{tr} A$ である。また $t = 0$ を代入すれば、定数項は $\chi_A(0) = \det(-A) = (-1)^n \det A$ である。

**3. 固有値の和と積**：$\chi_A(t) = \prod_{i=1}^n (t - \lambda_i)$ と分解するとき、右辺を展開すると

$$t^n - \left(\sum_{i=1}^n \lambda_i\right)t^{n-1} + \cdots + (-1)^n \prod_{i=1}^n \lambda_i$$

となる。$t^{n-1}$ の係数と定数項を比べることで $\operatorname{tr} A = \sum_{i=1}^n \lambda_i$ および $\det A = \prod_{i=1}^n \lambda_i$ を得る。∎
:::

### 6.2 相異なる固有値に属する固有ベクトルの一次独立性

[▶ 前編 2:50 から見る](video:linear_algebra_10_1@2:50)

:::proof 本数 $k$ に関する数学的帰納法
$k = 1$ のとき：$v_1$ は固有ベクトルなので $v_1 \neq 0$。よって $c_1 v_1 = 0 \implies c_1 = 0$ であり、1本 $\{v_1\}$ は一次独立である。

$k - 1$ 本（$k \ge 2$）で主張が成り立つと仮定する。相異なる固有値 $\lambda_1, \dots, \lambda_k$ に属する固有ベクトル $v_1, \dots, v_k$ が

$$c_1 v_1 + c_2 v_2 + \cdots + c_k v_k = 0 \qquad (c_i \in K)$$

を満たすとする。両辺に左から $A - \lambda_k I$ を掛ける。各 $i$ について $Av_i = \lambda_i v_i$ より $(A - \lambda_k I)v_i = (\lambda_i - \lambda_k)v_i$ であり、特に $i = k$ の項は $(\lambda_k - \lambda_k)v_k = 0$ となって消える。したがって

$$(A - \lambda_k I)\sum_{i=1}^k c_i v_i = \sum_{i=1}^{k-1} c_i(\lambda_i - \lambda_k)v_i = 0$$

を得る。$k - 1$ 本の組 $v_1, \dots, v_{k-1}$ は帰納法の仮定より一次独立なので、すべての $i = 1, \dots, k-1$ について $c_i(\lambda_i - \lambda_k) = 0$。固有値は相異なるので $\lambda_i - \lambda_k \neq 0$ であり、よって

$$c_1 = c_2 = \cdots = c_{k-1} = 0$$

が従う。これを元の線形結合に代入すると $c_k v_k = 0$ が残り、$v_k \neq 0$ より $c_k = 0$。以上より $v_1, \dots, v_k$ は一次独立である。∎
:::

### 6.3 幾何的重複度 $\le$ 代数的重複度の証明

[▶ 前編 3:37 から見る](video:linear_algebra_10_1@3:37)

:::proof 固有空間の基底の延長とブロック上三角化
$\lambda \in K$ を $A \in M_n(K)$ の固有値とし、$g = \dim V(\lambda)$ とおく。$\lambda$ は固有値なので $V(\lambda) \neq \{0\}$ であり、$g \ge 1$ である。

$V(\lambda)$ の基底 $v_1, \dots, v_g$ をとり、基底の延長（第06回）によってベクトル $u_1, \dots, u_{n-g}$ を補って $K^n$ の基底 $\mathcal{B} = \{v_1, \dots, v_g, u_1, \dots, u_{n-g}\}$ を作る。これらを列に並べた正則行列を $P = \begin{pmatrix} v_1 & \cdots & v_g & u_1 & \cdots & u_{n-g} \end{pmatrix}$ とする。

基底 $\mathcal{B}$ に関する $A$ の表現行列 $P^{-1}AP$ の各列は、各基底ベクトルの像を $\mathcal{B}$ の座標で表したものである。最初の $g$ 本については $Av_j = \lambda v_j$（$j = 1, \dots, g$）なので、第 $j$ 列は第 $j$ 成分が $\lambda$ で残りが $0$ となる。したがって、ある行列 $B \in M_{g \times (n-g)}(K)$、$C \in M_{n-g}(K)$ を用いて、ブロック上三角行列

$$P^{-1}AP = \begin{pmatrix} \lambda I_g & B \\ O & C \end{pmatrix}$$

と書ける。相似不変性（6.1）とブロック上三角行列の行列式（第09回の多重線形性・第1列からの余因子展開の繰り返し）により

$$\chi_A(t) = \det(tI_n - P^{-1}AP) = \det\begin{pmatrix} (t-\lambda)I_g & -B \\ O & tI_{n-g} - C \end{pmatrix} = (t - \lambda)^g \det(tI_{n-g} - C) = (t - \lambda)^g \chi_C(t)$$

を得る。これは $\chi_A(t)$ が $(t - \lambda)^g$ で割り切れることを示しているので、$m_a(\lambda) \ge g = \dim V(\lambda)$ である。以上より $1 \le \dim V(\lambda) \le m_a(\lambda)$ が成り立つ。∎
:::

### 6.4 対角化可能の判定定理の証明

[▶ 前編 4:02 から見る](video:linear_algebra_10_1@4:02)

判定定理の同値性 $(1) \iff (2) \iff (3)$ を3段階に分けて証明します。

:::proof ステップ1：$(1) \iff (2)$（$AP = PD$ の列ごとの解釈）
正則行列 $P$ の列ベクトルを $p_1, \dots, p_n$ とし、対角行列を $D = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$ とおく。$P^{-1}AP = D$ は $AP = PD$ と同値である。行列の積を列ごとに書き下すと

$$AP = \begin{pmatrix} Ap_1 & \cdots & Ap_n \end{pmatrix}, \qquad PD = \begin{pmatrix} \lambda_1 p_1 & \cdots & \lambda_n p_n \end{pmatrix}$$

なので、$AP = PD \iff$ すべての $j = 1, \dots, n$ で $Ap_j = \lambda_j p_j$ が成り立つ。ここで $P$ が正則であることは、列ベクトル $p_1, \dots, p_n$ が $K^n$ の基底をなすこと（特にすべて $p_j \neq 0$）と同値である。したがって $(1) \iff (2)$。∎
:::

:::proof ステップ2（補題）：異なる固有空間の基底を合わせた組の一次独立性
[▶ 前編 4:34 から見る](video:linear_algebra_10_1@4:34)

$A$ の相異なる固有値を $\lambda_1, \dots, \lambda_k$ とし、各固有空間 $V(\lambda_i)$ の基底を $\mathcal{B}_i = \{v_{i,1}, \dots, v_{i,g_i}\}$（$g_i = \dim V(\lambda_i)$）とする。これらすべてに関する線形関係

$$\sum_{i=1}^k \sum_{r=1}^{g_i} c_{i,r} v_{i,r} = 0 \qquad (c_{i,r} \in K)$$

が成り立つとする。各固有空間ごとの和を $w_i = \sum_{r=1}^{g_i} c_{i,r} v_{i,r} \in V(\lambda_i)$ とおくと、

$$w_1 + w_2 + \cdots + w_k = 0$$

である。もし $w_i \neq 0$ となる添字 $i$ が存在するとすれば、0でない $w_i$ だけを取り出した和は「相異なる固有値に属する固有ベクトルの非自明な線形結合 $= 0$」となり、6.2 の定理に矛盾する。よってすべての $i = 1, \dots, k$ で $w_i = 0$ である。各 $\mathcal{B}_i$ は $V(\lambda_i)$ の基底（一次独立）なので、すべての $i, r$ で $c_{i,r} = 0$ が従う。よって $\mathcal{B}_1 \cup \cdots \cup \mathcal{B}_k$ は一次独立である。∎
:::

:::proof ステップ3：$(2) \iff (3)$ と系の証明
**$(2) \Rightarrow (3)$**：$(1) \iff (2)$ より $P^{-1}AP = D = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$ と書ける。相似不変性（6.1）より $\chi_A(t) = \chi_D(t) = \prod_{i=1}^n (t - \lambda_i)$ なので、$\chi_A(t)$ は $K$ 上で一次式の積 $\prod_{j=1}^k (t - \mu_j)^{m_a(\mu_j)}$（$\mu_1, \dots, \mu_k$ は相異なる固有値）に分解する。ここで $D$ の対角成分に $\mu_j$ がちょうど $m_a(\mu_j)$ 個現れるから、$P$ の列のうち $\mu_j$ に対応する $m_a(\mu_j)$ 本は $V(\mu_j)$ に属する一次独立なベクトルである。よって $\dim V(\mu_j) \ge m_a(\mu_j)$。一方、6.3 より $\dim V(\mu_j) \le m_a(\mu_j)$ なので、すべての $j$ で $\dim V(\mu_j) = m_a(\mu_j)$ が成り立つ。

**$(3) \Rightarrow (2)$**：$\chi_A(t) = \prod_{j=1}^k (t - \mu_j)^{m_a(\mu_j)}$ の次数は $n$ なので $\sum_{j=1}^k m_a(\mu_j) = n$。仮定より $\dim V(\mu_j) = m_a(\mu_j)$ だから、各 $V(\mu_j)$ の基底 $\mathcal{B}_j$ をすべて合わせると、合計 $\sum_{j=1}^k \dim V(\mu_j) = \sum_{j=1}^k m_a(\mu_j) = n$ 本の固有ベクトルが得られる。ステップ2よりこの $n$ 本は一次独立であり、$n$ 次元空間 $K^n$ 内の $n$ 本の一次独立なベクトルなので $K^n$ の基底をなす。

**系の証明**：$A$ が $K$ 内に相異なる $n$ 個の固有値 $\lambda_1, \dots, \lambda_n$ をもつとき、$\chi_A(t) = \prod_{i=1}^n (t - \lambda_i)$ と分解し、各 $i$ で $m_a(\lambda_i) = 1$。6.3 の不等式 $1 \le \dim V(\lambda_i) \le m_a(\lambda_i) = 1$ より $\dim V(\lambda_i) = 1 = m_a(\lambda_i)$ となるから、条件 (3) を満たし対角化可能である。∎
:::

## 7. 図解・グラフ

:::figure{src="figures/eigen_grid_2d.svg" alt="行列 A=[[2,1],[1,2]] による2次元格子と単位円の変形図。左が変換前、右が変換後。固有ベクトル v1=(1,1)^T は同じ直線上で3倍に伸び、v2=(1,-1)^T は1倍のまま保たれる一方、標準基底 e1=(1,0)^T は (2,1)^T へ傾く。"}
**図1** 行列 $A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$ の作用（第3節・例(a)）。標準基底 $e_1$（橙）は傾きますが、固有ベクトル $v_1=(1,1)^{\mathsf{T}}$（青）は $3$ 倍、$v_2=(1,-1)^{\mathsf{T}}$（桃）は $1$ 倍と、破線で示した2本の固有直線上にとどまります。[▶ 前編 0:32 から見る](video:linear_algebra_10_1@0:32)
:::

:::figure{src="figures/shear_vs_rotation.svg" alt="実数上で対角化できない2種類の変換を比較する図。左はせん断行列 J=[[1,1],[0,1]] で、x軸方向だけが不変直線となり固有空間が1次元しか作れない。右は回転行列 R(pi/3) で、どの実ベクトルも60度回転するため実の固有直線が1本も存在しない。"}
**図2** $\mathbb{R}$ 上で対角化できない2つの仕組み。左のせん断 $J$（例(c)）は固有値が実数 $1$ に重なりますが、向きが変わらないのは $x$ 軸の1本だけで $m_g(1)=1<2$。右の回転 $R(\pi/3)$（例(d)）はすべての0でない実ベクトルの向きが変わるため、実固有値自体が存在しません。[▶ 後編 1:22 から見る](video:linear_algebra_10_2@1:22)
:::

:::figure{src="figures/eigenspace_3d.svg" alt="3x3 行列 C=[[2,0,0],[0,2,0],[1,0,3]] の3次元空間における固有空間の図。固有値2の2次元固有空間である平面 x+z=0（青）と、固有値3の1次元固有空間である z 軸（桃）が直和で R^3 全体を張る様子。"}
**図3** 例(b) の $3\times 3$ 行列 $C$ の固有空間。固有値 $\lambda = 2$ は重複度 $2$ ですが、固有空間 $V(2) = \{x+z=0\}$ が2次元の**平面**をなし、固有値 $\lambda = 3$ の1次元直線 $V(3)$（$z$ 軸）と合わせて $\mathbb{R}^3$ 全体の基底が作れます。
:::

:::figure{src="figures/fibonacci_ratio.svg" alt="左はフィボナッチ数の比 F(n+1)/F(n) が n=1..14 で黄金比 phi=(1+sqrt(5))/2 に振動しながら収束するグラフ。右はフィボナッチ行列 F のべき乗 F^n e_1 を単位ベクトル化した矢印が、主固有ベクトル (phi, 1)^T の直線へ急速に近づく幾何図。"}
**図4** フィボナッチ行列 $F = \begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}$ と黄金比 $\varphi \approx 1.618$（第8.2節）。左は隣接項の比 $F_{n+1}/F_n$ の収束、右は正規化した $F^n e_1$ の向きが最大固有値 $\varphi$ の固有直線 $\operatorname{span}\{(\varphi,1)^{\mathsf{T}}\}$ へ吸い込まれる様子です。
:::

## 8. 応用例

### 8.1 行列のべき乗 $A^n = PD^nP^{-1}$

[▶ 後編 2:35 から見る](video:linear_algebra_10_2@2:35)

$A$ が $P^{-1}AP = D = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$ と対角化できるとき、$A = PDP^{-1}$ を繰り返し掛けると隣り合う $P^{-1}P = I$ が次々と打ち消し合い、帰納法により任意の自然数 $n$ で

$$A^n = \underbrace{(PDP^{-1})(PDP^{-1})\cdots(PDP^{-1})}_{n\text{ 個}} = PD^nP^{-1} = P\begin{pmatrix} \lambda_1^n & & \\ & \ddots & \\ & & \lambda_n^n \end{pmatrix}P^{-1}$$

が成り立ちます（$A$ が正則、すなわちすべての $\lambda_i \neq 0$ のときは負の整数乗 $A^{-n} = PD^{-n}P^{-1}$ でも同様に成立します）。

例(a) の $A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$ では $P = \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$、$D = \operatorname{diag}(3, 1)$ なので、一般の $n \ge 1$ に対して

$$A^n = \frac{1}{2}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}\begin{pmatrix} 3^n & 0 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix} = \frac{1}{2}\begin{pmatrix} 3^n + 1 & 3^n - 1 \\ 3^n - 1 & 3^n + 1 \end{pmatrix}$$

となります。$n = 1$ では $\begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$、$n = 2$ では $\begin{pmatrix} 5 & 4 \\ 4 & 5 \end{pmatrix}$、$n = 10$ では第3節の $\begin{pmatrix} 29525 & 29524 \\ 29524 & 29525 \end{pmatrix}$ に一致します。

### 8.2 フィボナッチ数列と黄金比 $\varphi$

[▶ 後編 2:54 から見る](video:linear_algebra_10_2@2:54)

フィボナッチ数列 $F_0 = 0,\ F_1 = 1,\ F_{n+2} = F_{n+1} + F_n$（$0, 1, 1, 2, 3, 5, 8, 13, \dots$）は、連続する2項を列ベクトルにまとめることで行列の積に書き換えられます。

$$\begin{pmatrix} F_{n+1} \\ F_n \end{pmatrix} = \begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} F_n \\ F_{n-1} \end{pmatrix} \implies \begin{pmatrix} F_{n+1} \\ F_n \end{pmatrix} = F^n \begin{pmatrix} 1 \\ 0 \end{pmatrix}, \qquad F = \begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}$$

フィボナッチ行列 $F$ の特性多項式は

$$\chi_F(t) = \det\begin{pmatrix} t-1 & -1 \\ -1 & t \end{pmatrix} = t^2 - t - 1$$

であり、固有値は**黄金比** $\varphi$ とその共役 $\psi$ です。

$$\varphi = \frac{1 + \sqrt{5}}{2} \approx 1.618034, \qquad \psi = \frac{1 - \sqrt{5}}{2} \approx -0.618034$$

検算すると $\varphi + \psi = 1 = \operatorname{tr} F$、$\varphi\psi = -1 = \det F$、$\varphi - \psi = \sqrt{5}$ です。また $\varphi^2 = \varphi + 1$、$\psi^2 = \psi + 1$ を満たすので、

$$F\begin{pmatrix} \varphi \\ 1 \end{pmatrix} = \begin{pmatrix} \varphi + 1 \\ \varphi \end{pmatrix} = \begin{pmatrix} \varphi^2 \\ \varphi \end{pmatrix} = \varphi\begin{pmatrix} \varphi \\ 1 \end{pmatrix}, \qquad F\begin{pmatrix} \psi \\ 1 \end{pmatrix} = \psi\begin{pmatrix} \psi \\ 1 \end{pmatrix}$$

より、固有ベクトルは $v_\varphi = \begin{pmatrix} \varphi \\ 1 \end{pmatrix}$、$v_\psi = \begin{pmatrix} \psi \\ 1 \end{pmatrix}$ です。

これを用いて第9節の問3（講義の確認問題3）で一般項（ビネの公式）$F_n = \dfrac{\varphi^n - \psi^n}{\sqrt{5}}$ を導きます。さらに $|\psi/\varphi| = \dfrac{\sqrt{5}-1}{\sqrt{5}+1} = \dfrac{3-\sqrt{5}}{2} \approx 0.381966 < 1$ なので $n \to \infty$ で $(\psi/\varphi)^n \to 0$ となり、

$$\frac{F_{n+1}}{F_n} = \frac{\varphi^{n+1} - \psi^{n+1}}{\varphi^n - \psi^n} = \varphi\cdot\frac{1 - (\psi/\varphi)^{n+1}}{1 - (\psi/\varphi)^n} \longrightarrow \varphi \qquad (n \to \infty)$$

と、隣接項の比が黄金比 $\varphi$ に収束することがわかります（図4）。

### 8.3 ほかの分野とのつながり

- **マルコフ連鎖（確率過程の定常状態）**：たとえば2つの状態の間を毎ステップ遷移する行列
  $$M = \begin{pmatrix} 0.8 & 0.3 \\ 0.2 & 0.7 \end{pmatrix} = \frac{1}{10}\begin{pmatrix} 8 & 3 \\ 2 & 7 \end{pmatrix}$$
  を考えると、$\chi_M(t) = (t-1)\left(t - \frac{1}{2}\right)$ で固有値は $\lambda_1 = 1$（固有ベクトル $\begin{pmatrix} 3 \\ 2 \end{pmatrix}$）と $\lambda_2 = \frac{1}{2}$（固有ベクトル $\begin{pmatrix} 1 \\ -1 \end{pmatrix}$）です。任意の初期確率分布 $x_0 = \begin{pmatrix} p \\ 1-p \end{pmatrix}$ を固有ベクトルで分解すると $x_0 = \begin{pmatrix} 0.6 \\ 0.4 \end{pmatrix} + (p - 0.6)\begin{pmatrix} 1 \\ -1 \end{pmatrix}$ となり、
  $$M^n x_0 = \begin{pmatrix} 0.6 \\ 0.4 \end{pmatrix} + \left(\frac{1}{2}\right)^n (p - 0.6)\begin{pmatrix} 1 \\ -1 \end{pmatrix} \longrightarrow \begin{pmatrix} 0.6 \\ 0.4 \end{pmatrix} \qquad (n \to \infty)$$
  と、初期分布によらず固有値 $1$ の定常分布 $(0.6, 0.4)^{\mathsf{T}}$ に収束します。Google の PageRank も巨大なマルコフ行列の固有値 $1$ の固有ベクトルを求める応用です。
- **連立線形微分方程式**（[常微分方程式の入口](node:ode_intro)）：$\dfrac{dx}{dt} = Ax$ は、$A = PDP^{-1}$ のとき $x = Py$ と変数変換すると $\dfrac{dy}{dt} = Dy$ すなわち $\dfrac{dy_i}{dt} = \lambda_i y_i$ と互いに独立な1変数方程式に分かれ、$y_i(t) = c_i e^{\lambda_i t}$ と解けます。
- **量子力学と多変数の極値判定**：量子力学では物理量が演算子（行列）で表され、観測されるエネルギー準位はその固有値です（[束縛状態とエネルギー準位](node:bound_states)）。また多変数微積分の極値判定では、ヘッセ行列（実対称行列）の固有値の符号が極小・極大・鞍点を決めます（第12回のスペクトル定理で詳しく学びます）。

:::code{lang="python" title="Python（sympy）で固有値・対角化・べき乗を確かめる"}
```python
import sympy as sp

t = sp.symbols("t")
A = sp.Matrix([[2, 1], [1, 2]])
print("charpoly:", sp.factor(A.charpoly(t).as_expr()))  # (t - 3)*(t - 1)
P, D = A.diagonalize()
print("P =", P, "D =", D)
print("P^-1 A P == D:", P.inv() * A * P == D)           # True

F = sp.Matrix([[1, 1], [1, 0]])
print("F^10 * (1, 0)^T =", (F**10) * sp.Matrix([1, 0])) # Matrix([[89], [55]]) -> F_11=89, F_10=55
```
:::

## 9. 演習問題と解答

まず自分で紙に計算してから、「解答を見る」を開いて確認してください。問1〜問3は講義の確認問題です（[▶ 後編 3:11 から見る](video:linear_algebra_10_2@3:11)）。問4〜問7は理解を広げる追加演習です。

:::exercise{id="q1"} 問1（講義の確認問題1：$2\times 2$ 行列の対角化）
行列
$$A = \begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}$$
を対角化せよ（正則行列 $P$ と対角行列 $D = P^{-1}AP$ を1組求めよ）。

:::solution
[▶ 後編 3:48 から見る](video:linear_algebra_10_2@3:48)

**1. 特性多項式と固有値**：
$$\chi_A(t) = \det\begin{pmatrix} t-4 & -1 \\ -2 & t-3 \end{pmatrix} = (t-4)(t-3) - 2 = t^2 - 7t + 10 = (t-2)(t-5)$$
よって固有値は $\lambda = 5, 2$（和 $5+2 = 7 = \operatorname{tr} A$、積 $5\cdot 2 = 10 = \det A$）。相異なる2つの固有値をもつので対角化可能です。

**2. 固有ベクトル**：
- $\lambda = 5$ のとき：
  $$A - 5I = \begin{pmatrix} -1 & 1 \\ 2 & -2 \end{pmatrix} \xrightarrow{\text{行基本変形}} \begin{pmatrix} 1 & -1 \\ 0 & 0 \end{pmatrix}$$
  より $x - y = 0$。固有ベクトルとして $v_1 = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$ をとれます。
- $\lambda = 2$ のとき：
  $$A - 2I = \begin{pmatrix} 2 & 1 \\ 2 & 1 \end{pmatrix} \xrightarrow{\text{行基本変形}} \begin{pmatrix} 1 & \frac{1}{2} \\ 0 & 0 \end{pmatrix}$$
  より $2x + y = 0$。固有ベクトルとして $v_2 = \begin{pmatrix} 1 \\ -2 \end{pmatrix}$ をとれます（検算：$A\begin{pmatrix} 1 \\ -2 \end{pmatrix} = \begin{pmatrix} 2 \\ -4 \end{pmatrix} = 2\begin{pmatrix} 1 \\ -2 \end{pmatrix}$）。

**3. 対角化**：
$$P = \begin{pmatrix} 1 & 1 \\ 1 & -2 \end{pmatrix}, \qquad P^{-1} = \frac{1}{3}\begin{pmatrix} 2 & 1 \\ 1 & -1 \end{pmatrix}$$
とおくと、
$$P^{-1}AP = \frac{1}{3}\begin{pmatrix} 2 & 1 \\ 1 & -1 \end{pmatrix}\begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 1 & -2 \end{pmatrix} = \frac{1}{3}\begin{pmatrix} 2 & 1 \\ 1 & -1 \end{pmatrix}\begin{pmatrix} 5 & 2 \\ 5 & -4 \end{pmatrix} = \begin{pmatrix} 5 & 0 \\ 0 & 2 \end{pmatrix}$$
（答え：$P = \begin{pmatrix} 1 & 1 \\ 1 & -2 \end{pmatrix}$、$D = \operatorname{diag}(5, 2)$。列を入れ替えた $P = \begin{pmatrix} 1 & 1 \\ -2 & 1 \end{pmatrix}$、$D = \operatorname{diag}(2, 5)$ や各列の0でない定数倍も正解です。）
:::
:::

:::exercise{id="q2"} 問2（講義の確認問題2：対角化できないことの証明）
行列
$$J = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$$
が（$\mathbb{R}$ 上でも $\mathbb{C}$ 上でも）対角化できないことを示せ。

:::solution
[▶ 後編 4:25 から見る](video:linear_algebra_10_2@4:25)

**方法1（判定定理による直接証明）**：
特性多項式は $\chi_J(t) = \det\begin{pmatrix} t-1 & -1 \\ 0 & t-1 \end{pmatrix} = (t-1)^2$ であり、固有値は $\lambda = 1$ のみで代数的重複度は $m_a(1) = 2$ である。一方、
$$J - I = \begin{pmatrix} 0 & 1 \\ 0 & 0 \end{pmatrix}$$
より $(J - I)\begin{pmatrix} x \\ y \end{pmatrix} = 0 \iff y = 0$。したがって固有空間は $V(1) = \operatorname{Ker}(J - I) = \operatorname{span}\!\left\{\begin{pmatrix} 1 \\ 0 \end{pmatrix}\right\}$ であり、幾何的重複度は
$$\dim V(1) = 1 < 2 = m_a(1)$$
となる。よって対角化可能の判定定理より、$J$ は対角化できない。

**方法2（背理法による別解）**：
もしある正則行列 $P$ と対角行列 $D$ で $P^{-1}JP = D$ と対角化できたとする。相似不変性より $\chi_D(t) = \chi_J(t) = (t-1)^2$ なので、$D$ の対角成分はすべて $1$、すなわち $D = I$ でなければならない。ところが $P^{-1}JP = I$ の両辺に左から $P$、右から $P^{-1}$ を掛けると
$$J = PIP^{-1} = I$$
となり、$J \neq I$ に矛盾する。よって $J$ は対角化できない。∎
:::
:::

:::exercise{id="q3"} 問3（講義の確認問題3：フィボナッチ数の一般項）
フィボナッチ数列 $F_0 = 0,\ F_1 = 1,\ F_{n+2} = F_{n+1} + F_n$ の一般項
$$F_n = \frac{\varphi^n - \psi^n}{\sqrt{5}} \qquad \left(\varphi = \frac{1+\sqrt{5}}{2},\ \psi = \frac{1-\sqrt{5}}{2}\right)$$
を、行列 $F = \begin{pmatrix} 1 & 1 \\ 1 & 0 \end{pmatrix}$ の固有ベクトルを用いて導け。また $n = 0, 1, 2, 5$ で値が一致することを確認せよ。

:::solution
[▶ 後編 4:54 から見る](video:linear_algebra_10_2@4:54)

第8.2節より、$\begin{pmatrix} F_{n+1} \\ F_n \end{pmatrix} = F^n \begin{pmatrix} 1 \\ 0 \end{pmatrix}$ であり、$F$ の固有値は $\varphi, \psi$、対応する固有ベクトルは $v_\varphi = \begin{pmatrix} \varphi \\ 1 \end{pmatrix}$、$v_\psi = \begin{pmatrix} \psi \\ 1 \end{pmatrix}$ である。

初期ベクトル $\begin{pmatrix} 1 \\ 0 \end{pmatrix}$ を $v_\varphi, v_\psi$ の線形結合で表す。$\begin{pmatrix} \varphi \\ 1 \end{pmatrix} - \begin{pmatrix} \psi \\ 1 \end{pmatrix} = \begin{pmatrix} \varphi - \psi \\ 0 \end{pmatrix} = \begin{pmatrix} \sqrt{5} \\ 0 \end{pmatrix}$ であるから、
$$\begin{pmatrix} 1 \\ 0 \end{pmatrix} = \frac{1}{\sqrt{5}}\begin{pmatrix} \varphi \\ 1 \end{pmatrix} - \frac{1}{\sqrt{5}}\begin{pmatrix} \psi \\ 1 \end{pmatrix}$$
両辺に左から $F^n$ を掛けると、$F^n v_\varphi = \varphi^n v_\varphi$、$F^n v_\psi = \psi^n v_\psi$ より
$$\begin{pmatrix} F_{n+1} \\ F_n \end{pmatrix} = F^n\begin{pmatrix} 1 \\ 0 \end{pmatrix} = \frac{\varphi^n}{\sqrt{5}}\begin{pmatrix} \varphi \\ 1 \end{pmatrix} - \frac{\psi^n}{\sqrt{5}}\begin{pmatrix} \psi \\ 1 \end{pmatrix} = \begin{pmatrix} \dfrac{\varphi^{n+1} - \psi^{n+1}}{\sqrt{5}} \\[10pt] \dfrac{\varphi^n - \psi^n}{\sqrt{5}} \end{pmatrix}$$
第2成分を読み取ることで、ビネの公式 $F_n = \dfrac{\varphi^n - \psi^n}{\sqrt{5}}$ を得る。

**値の確認**（$\varphi + \psi = 1$、$\varphi - \psi = \sqrt{5}$、$\varphi\psi = -1$ を用いる）：
- $n = 0$：$\dfrac{1 - 1}{\sqrt{5}} = 0 = F_0$
- $n = 1$：$\dfrac{\varphi - \psi}{\sqrt{5}} = \dfrac{\sqrt{5}}{\sqrt{5}} = 1 = F_1$
- $n = 2$：$\dfrac{\varphi^2 - \psi^2}{\sqrt{5}} = \dfrac{(\varphi-\psi)(\varphi+\psi)}{\sqrt{5}} = 1 = F_2$
- $n = 5$：$\varphi^5 = \dfrac{11 + 5\sqrt{5}}{2}$、$\psi^5 = \dfrac{11 - 5\sqrt{5}}{2}$ より $\dfrac{\varphi^5 - \psi^5}{\sqrt{5}} = \dfrac{5\sqrt{5}}{\sqrt{5}} = 5 = F_5$。
:::
:::

:::exercise{id="q4"} 問4（$3\times 3$ 行列の重複固有値と対角化可能条件）
実数パラメータ $a$ を含む $3\times 3$ 行列
$$B(a) = \begin{pmatrix} 2 & a & 0 \\ 0 & 2 & 0 \\ 0 & 1 & 5 \end{pmatrix}$$
が $\mathbb{R}$ 上で対角化可能となるための $a$ の必要十分条件を求めよ。また、対角化可能な場合の正則行列 $P$ と対角行列 $D = P^{-1}B(a)P$ を1組求めよ。

:::solution
$B(a)$ の特性多項式を第1列（または第3列）で余因子展開して計算すると、
$$\chi_{B(a)}(t) = \det\begin{pmatrix} t-2 & -a & 0 \\ 0 & t-2 & 0 \\ 0 & -1 & t-5 \end{pmatrix} = (t-2)\det\begin{pmatrix} t-2 & 0 \\ -1 & t-5 \end{pmatrix} = (t-2)^2(t-5)$$
よって $a$ によらず固有値は $\lambda = 2$（$m_a(2) = 2$）と $\lambda = 5$（$m_a(5) = 1$）である。$\lambda = 5$ は単根なので必ず $\dim V(5) = 1$。したがって判定定理より、$B(a)$ が対角化可能であることは $\dim V(2) = 2$、すなわち $\operatorname{rank}(B(a) - 2I) = 3 - 2 = 1$ であることと同値である。

$$B(a) - 2I = \begin{pmatrix} 0 & a & 0 \\ 0 & 0 & 0 \\ 0 & 1 & 3 \end{pmatrix}$$

- **$a \neq 0$ のとき**：第1行を $\frac{1}{a}$ 倍し、第3行から第1行を引くと
  $$\begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 3 \end{pmatrix} \longrightarrow \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{pmatrix}$$
  となり $\operatorname{rank}(B(a)-2I) = 2$、よって $\dim V(2) = 1 < 2$ で対角化不可能。
- **$a = 0$ のとき**：
  $$B(0) - 2I = \begin{pmatrix} 0 & 0 & 0 \\ 0 & 0 & 0 \\ 0 & 1 & 3 \end{pmatrix} \longrightarrow \begin{pmatrix} 0 & 1 & 3 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}$$
  となり $\operatorname{rank}(B(0)-2I) = 1$、よって $\dim V(2) = 2 = m_a(2)$ で対角化可能。

以上より必要十分条件は **$a = 0$** である。

**$a = 0$ のときの対角化**：
- $\lambda = 2$：$y + 3z = 0$（$x, z$ が自由変数）より $V(2)$ の基底は $v_1 = \begin{pmatrix} 1 \\ 0 \\ 0 \end{pmatrix}$、$v_2 = \begin{pmatrix} 0 \\ -3 \\ 1 \end{pmatrix}$。
- $\lambda = 5$：
  $$B(0) - 5I = \begin{pmatrix} -3 & 0 & 0 \\ 0 & -3 & 0 \\ 0 & 1 & 0 \end{pmatrix} \longrightarrow \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 0 \end{pmatrix}$$
  より $x = 0, y = 0$、よって $V(5) = \operatorname{span}\!\left\{\begin{pmatrix} 0 \\ 0 \\ 1 \end{pmatrix}\right\}$。

したがって
$$P = \begin{pmatrix} 1 & 0 & 0 \\ 0 & -3 & 0 \\ 0 & 1 & 1 \end{pmatrix}, \qquad P^{-1} = \begin{pmatrix} 1 & 0 & 0 \\ 0 & -\frac{1}{3} & 0 \\ 0 & \frac{1}{3} & 1 \end{pmatrix}$$
とおくと $P^{-1}B(0)P = \begin{pmatrix} 2 & 0 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 5 \end{pmatrix}$ となる。
:::
:::

:::exercise{id="q5"} 問5（対角化による行列のべき乗）
問1の行列 $A = \begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}$ に対して、任意の自然数 $n$ における $A^n$ を求めよ。また $n = 3$ の値を公式と直接計算の両方で確かめよ。

:::solution
問1より $P = \begin{pmatrix} 1 & 1 \\ 1 & -2 \end{pmatrix}$、$P^{-1} = \frac{1}{3}\begin{pmatrix} 2 & 1 \\ 1 & -1 \end{pmatrix}$、$D = \begin{pmatrix} 5 & 0 \\ 0 & 2 \end{pmatrix}$ であり、$A = PDP^{-1}$ を満たす。よって

$$\begin{aligned}
A^n &= PD^nP^{-1} = \frac{1}{3}\begin{pmatrix} 1 & 1 \\ 1 & -2 \end{pmatrix}\begin{pmatrix} 5^n & 0 \\ 0 & 2^n \end{pmatrix}\begin{pmatrix} 2 & 1 \\ 1 & -1 \end{pmatrix} \\
&= \frac{1}{3}\begin{pmatrix} 5^n & 2^n \\ 5^n & -2^{n+1} \end{pmatrix}\begin{pmatrix} 2 & 1 \\ 1 & -1 \end{pmatrix}
= \frac{1}{3}\begin{pmatrix} 2\cdot 5^n + 2^n & 5^n - 2^n \\ 2\cdot 5^n - 2^{n+1} & 5^n + 2^{n+1} \end{pmatrix}
\end{aligned}$$

**$n = 3$ での確認**：
- 公式に $5^3 = 125,\ 2^3 = 8,\ 2^4 = 16$ を代入すると
  $$A^3 = \frac{1}{3}\begin{pmatrix} 250 + 8 & 125 - 8 \\ 250 - 16 & 125 + 16 \end{pmatrix} = \frac{1}{3}\begin{pmatrix} 258 & 117 \\ 234 & 141 \end{pmatrix} = \begin{pmatrix} 86 & 39 \\ 78 & 47 \end{pmatrix}$$
- 直接計算では $A^2 = \begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}\begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix} = \begin{pmatrix} 18 & 7 \\ 14 & 11 \end{pmatrix}$、$A^3 = A^2 A = \begin{pmatrix} 18 & 7 \\ 14 & 11 \end{pmatrix}\begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix} = \begin{pmatrix} 86 & 39 \\ 78 & 47 \end{pmatrix}$ となり完全に一致する。
:::
:::

:::exercise{id="q6"} 問6（複素固有値をもつ実行列の対角化）
実行列
$$M = \begin{pmatrix} 1 & -2 \\ 1 & 1 \end{pmatrix}$$
について、$\mathbb{R}$ 上および $\mathbb{C}$ 上での固有値と対角化可能性を判定せよ。対角化可能な体の上で $P^{-1}MP = D$ を満たす $P, D$ を1組求めよ。

:::solution
特性多項式は
$$\chi_M(t) = \det\begin{pmatrix} t-1 & 2 \\ -1 & t-1 \end{pmatrix} = (t-1)^2 + 2 = t^2 - 2t + 3$$
判別式は $(-2)^2 - 4\cdot 3 = -8 < 0$ である。

- **$\mathbb{R}$ 上**：実固有値をもたないため、$\mathbb{R}$ 上では**対角化不可能**である。
- **$\mathbb{C}$ 上**：2つの相異なる複素固有値 $\lambda_1 = 1 + i\sqrt{2}$、$\lambda_2 = 1 - i\sqrt{2}$ をもつので、$\mathbb{C}$ 上では**対角化可能**である（和 $2 = \operatorname{tr} M$、積 $1^2 + 2 = 3 = \det M$）。

各固有ベクトルを求める。
- $\lambda_1 = 1 + i\sqrt{2}$ のとき：
  $$M - \lambda_1 I = \begin{pmatrix} -i\sqrt{2} & -2 \\ 1 & -i\sqrt{2} \end{pmatrix} \xrightarrow{\text{行基本変形}} \begin{pmatrix} 1 & -i\sqrt{2} \\ 0 & 0 \end{pmatrix}$$
  より $x - i\sqrt{2}\,y = 0$。よって $v_1 = \begin{pmatrix} i\sqrt{2} \\ 1 \end{pmatrix}$。
- $\lambda_2 = 1 - i\sqrt{2}$ のとき：実行列の共役固有値なので成分の複素共役をとって $v_2 = \begin{pmatrix} -i\sqrt{2} \\ 1 \end{pmatrix}$（直接 $(M - \lambda_2 I)v_2 = 0$ を確かめても成立）。

よって
$$P = \begin{pmatrix} i\sqrt{2} & -i\sqrt{2} \\ 1 & 1 \end{pmatrix}, \qquad P^{-1} = \frac{1}{2}\begin{pmatrix} -\frac{i}{\sqrt{2}} & 1 \\ \frac{i}{\sqrt{2}} & 1 \end{pmatrix}$$
とおくと $P^{-1}MP = \begin{pmatrix} 1+i\sqrt{2} & 0 \\ 0 & 1-i\sqrt{2} \end{pmatrix}$ となる。
:::
:::

:::exercise{id="q7"} 問7（固有値の性質と転置行列）
$n$ 次正方行列 $A \in M_n(K)$ について、次を示せ。

1. $v$ が $A$ の固有値 $\lambda$ に属する固有ベクトルならば、任意の整数 $k \ge 1$ に対して $v$ は $A^k$ の固有値 $\lambda^k$ に属する固有ベクトルである。さらに $A$ が正則ならば $\lambda \neq 0$ であり、$v$ は $A^{-1}$ の固有値 $\lambda^{-1}$ に属する固有ベクトルである。
2. 転置行列 $A^{\mathsf{T}}$ は $A$ と同じ特性多項式（したがって同じ固有値）をもつ。しかし固有ベクトルは一般には一致しないことを、$2\times 2$ 行列の具体例で示せ。

:::solution
**1.** $v \neq 0$ かつ $Av = \lambda v$ とする。$k$ に関する帰納法で $A^k v = \lambda^k v$ を示す。$k = 1$ は仮定そのもの。$A^k v = \lambda^k v$ を仮定すると
$$A^{k+1}v = A(A^k v) = A(\lambda^k v) = \lambda^k (Av) = \lambda^{k+1}v$$
となり成立する（$v \neq 0$ なので固有ベクトルである）。

さらに $A$ が正則のとき、もし $\lambda = 0$ ならば $Av = 0$ となり、左から $A^{-1}$ を掛けて $v = 0$ となって $v \neq 0$ に矛盾する。よって $\lambda \neq 0$。そこで $Av = \lambda v$ の両辺に左から $\lambda^{-1}A^{-1}$ を掛けると
$$\lambda^{-1}v = A^{-1}v \qquad \text{すなわち} \qquad A^{-1}v = \lambda^{-1}v$$
となり、$v$ は $A^{-1}$ の固有値 $\lambda^{-1}$ に属する固有ベクトルである。

**2.** 行列式の転置不変性 $\det(X^{\mathsf{T}}) = \det X$（第09回）および $(tI - A)^{\mathsf{T}} = tI - A^{\mathsf{T}}$ より、
$$\chi_{A^{\mathsf{T}}}(t) = \det(tI - A^{\mathsf{T}}) = \det\bigl((tI - A)^{\mathsf{T}}\bigr) = \det(tI - A) = \chi_A(t)$$
したがって $A^{\mathsf{T}}$ と $A$ は同じ特性多項式と同じ固有値をもつ。

**固有ベクトルが一致しない具体例**：
$$A = \begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}, \qquad A^{\mathsf{T}} = \begin{pmatrix} 1 & 0 \\ 1 & 2 \end{pmatrix}$$
とする。どちらも特性多項式は $(t-1)(t-2)$ で固有値は $1, 2$ である。固有値 $\lambda = 2$ に属する $A$ の固有ベクトルは $v = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$（$Av = \begin{pmatrix} 2 \\ 2 \end{pmatrix} = 2v$）であるが、
$$A^{\mathsf{T}}\begin{pmatrix} 1 \\ 1 \end{pmatrix} = \begin{pmatrix} 1 \\ 3 \end{pmatrix} \neq 2\begin{pmatrix} 1 \\ 1 \end{pmatrix}$$
であり、$A^{\mathsf{T}}$ の固有値 $2$ に属する固有ベクトルは $\begin{pmatrix} 0 \\ 1 \end{pmatrix}$ の定数倍である。このように、$A$ と $A^{\mathsf{T}}$ の固有空間は一般には一致しない（対称行列 $A^{\mathsf{T}} = A$ では当然一致する）。∎
:::
:::

## 10. 関連する知識ノード

- 線型代数の教材：前回 [第09回 行列式](text:la_09_determinant)／次回 [第11回 内積空間と直交化](text:la_11_inner_product)。
- 前提：[表現行列と基底変換](node:change_of_basis) — 基底変換公式 $B = P^{-1}AP$ と相似不変量（第08回）。
- 前提：[行列式](node:determinant) — 積公式・正則性の判定・ブロック三角行列の行列式・転置不変性（第09回）。
- 前提：[核・像と次元定理](node:kernel_image_rank) — 固有空間 $V(\lambda) = \operatorname{Ker}(A-\lambda I)$ の次元計算（第07回）。
- 前提：[ベクトル空間・基底・次元](node:vector_space_basis) — 一次独立と基底の延長（第05・06回）。
- この回：[固有値・対角化とスペクトル定理（二次形式）](node:eigen_quadratic_form) — 第10回の対角化と第12回の実対称行列の直交対角化をまとめた中心ノード。
- 次の回：[内積空間と直交化・最小二乗法](node:inner_product_orthogonal) — 第11回では内積・グラム＝シュミットの直交化・直交行列を導入し、第12回で「実対称行列は必ず直交行列で対角化できる（スペクトル定理）」ことを証明します。
- 発展（大学微分積分とのつながり）：[連鎖律・高次偏微分・多変数テイラー](node:chain_rule_taylor)（学習テキスト：[多変数テイラー・ヘッセ行列](text:calc_08_chain_rule_taylor)）・[極値・陰関数定理・ラグランジュの未定乗数法](node:extrema_lagrange) — 多変数関数の極値判定は、実対称行列であるヘッセ行列の固有値と二次形式の正定値性に直結します（詳しくは第12回）。
- 関連・応用：[漸化式](node:mb_recurrence)（隣接3項間漸化式と行列のべき乗）、[常微分方程式の入口](node:ode_intro)（連立線形微分方程式）、[束縛状態とエネルギー準位](node:bound_states)（量子力学の固有値問題）。

:::note 第10回のまとめ
[▶ 後編 5:25 から見る](video:linear_algebra_10_2@5:25)

- **固有値・固有ベクトル・固有空間**：$Av = \lambda v$（$v \neq 0$）、$V(\lambda) = \operatorname{Ker}(A - \lambda I)$、特性多項式 $\chi_A(t) = \det(tI - A) = 0$。
- **相似不変性と基本定理**：相似な行列は特性多項式が一致し（$\operatorname{tr} A = \sum \lambda_i$、$\det A = \prod \lambda_i$）、相異なる固有値の固有ベクトルは一次独立、常に $1 \le \dim V(\lambda) \le m_a(\lambda)$。
- **対角化可能の判定定理**：$P^{-1}AP = D$ $\iff$ 固有ベクトルからなる基底が存在 $\iff$ $\chi_A(t)$ が体 $K$ 上で一次式に分解し、全固有値で幾何的重複度 ＝ 代数的重複度（相異なる $n$ 個の固有値は十分条件）。
- **応用と次回予告**：$A^n = PD^nP^{-1}$ による行列のべき乗とフィボナッチ数列の一般項（ビネの公式）。次回は第11回「内積空間と直交化」へ進みます。
:::
