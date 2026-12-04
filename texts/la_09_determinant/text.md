$2\times 2$ 行列 $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$ が正則であるための条件は $ad - bc \neq 0$ でした。この量 $ad - bc$ は単なる計算上の都合ではなく、$A$ の2本の列ベクトルが張る平行四辺形の「符号付き面積」を表しています。本章の主役である**行列式（determinant）**は、この $ad - bc$ を一般の $n\times n$ 正方行列へ拡張し、線形変換による $n$ 次元の符号付き体積拡大率・正則性の判定・基底変換に対する不変量・さらには逆行列や連立一次方程式の明示公式までを一挙に統べる道具です。

このテキストは講義動画（前編 09a・後編 09b）の内容を、動画を見なくても独立して通読できるように組み直したものです。各節や証明の頭にある「▶」のリンクから、動画の対応する場面へ直接移動して確認できます。

## 1. 学習目的

この章を終えたとき、次のことができるようになるのが目標です。

1. $2\times 2$ の符号付き面積・$3\times 3$ の符号付き体積の直感をもとに、一般の $n\times n$ 行列の行列式を列ベクトルに関する3性質 **(D1) 多重線形性・(D2) 交代性・(D3) 正規化 $\det I = 1$** によって特徴づけられる。
2. (D1)・(D2) だけから「列交換で符号反転」「他列の定数倍を加えても不変」「列が一次従属なら $0$」の3つの帰結を証明できる。
3. 置換と転倒数・符号 $\operatorname{sgn}\sigma$ を定義し、(D1)〜(D3) を満たす行列式が**ライプニッツの公式**でただ1つ存在すること（一意性と存在）を証明できる。
4. 転置不変性 $\det A^{\mathsf T} = \det A$ を証明し、行・列基本変形による上三角化で $4\times 4$ 以上の行列式を正確に計算できる（サラスの方法が $3\times 3$ 限定である理由も説明できる）。
5. 積公式 $\det(AB) = \det A \cdot \det B$ を一意性の特徴づけから証明し、**正則性の判定**（$A$ が正則 $\iff \det A \neq 0$）・$\det(A^{-1}) = 1/\det A$・相似不変性 $\det(P^{-1}AP) = \det A$ を導ける。
6. 余因子展開、余因子行列 $\operatorname{adj} A$ による関係式 $A\cdot\operatorname{adj} A = (\det A)I$、逆行列公式 $A^{-1} = \frac{1}{\det A}\operatorname{adj} A$、およびクラメルの公式を証明して計算に使える。

:::note 講義動画との対応
- **前編（09a：特徴づけ・置換と符号・ライプニッツの公式・サラス・三角行列）**：[▶ 前編 0:00 から見る](video:linear_algebra_09_1@0:00)
- **後編（09b：転置不変性・積公式・正則性・余因子展開・余因子行列・確認問題）**：[▶ 後編 0:00 から見る](video:linear_algebra_09_2@0:00)
:::

## 2. 前提知識

本章では次の内容を使います。必要に応じてリンク先の知識ノードを確認してください。

- **連立一次方程式と掃き出し法**（[ベクトル・線形結合と連立一次方程式](node:la_vectors_linear_systems)）：3種類の行基本変形（行の交換・定数倍・他行の定数倍を加える）と階段形・簡約階段形。
- **逆行列と基本行列**（[行列と線形写像・逆行列](node:linear_algebra_matrix)）：各行基本変形に対応する基本行列 $E$ の左からの積、正方行列に対する同値条件「$A$ が正則 $\iff$ 簡約階段形が単位行列 $I$」、および $2\times 2$ の逆行列公式 $A^{-1} = \frac{1}{ad-bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$。
- **一次独立と標準基底**（[ベクトル空間・基底・次元](node:vector_space_basis)）：$K^n$ の標準基底 $\mathbf{e}_1, \dots, \mathbf{e}_n$ と、任意の列ベクトル $\mathbf{a}_j = \sum_{i=1}^n a_{ij}\mathbf{e}_i$ の展開。
- **階数と正則性**（[核・像と次元定理](node:kernel_image_rank)）：$n\times n$ 正方行列が正則でないとき、簡約階段形の最下行がすべて $0$ になること。
- **表現行列と相似**（[表現行列と基底変換](node:change_of_basis)）：基底変換による変換公式 $B = P^{-1}AP$。第08回で予告した3つ目の相似不変量（階数・トレースに続く「行列式」）を本章で回収します。

## 3. 具体例：符号付き面積・体積から行列式を見る

一般の公理に入る前に、$2\times 2$ と $3\times 3$ の具体的な行列で「行列式が何を測っているのか」を確かめましょう。

### 3.1 $2\times 2$ 行列と平行四辺形の符号付き面積

[▶ 前編 0:26 から見る](video:linear_algebra_09_1@0:26)

$2\times 2$ 行列 $A = \begin{pmatrix} \mathbf{a}_1 & \mathbf{a}_2 \end{pmatrix}$ は、単位正方形 $[0,1]^2$（2辺が標準基底 $\mathbf{e}_1, \mathbf{e}_2$）を、2本の列ベクトル $\mathbf{a}_1, \mathbf{a}_2$ が張る平行四辺形へ移します。次の3つの行列を比べてみます。

$$A = \begin{pmatrix} 2 & 1 \\ 1 & 3 \end{pmatrix}, \qquad B = \begin{pmatrix} 1 & 2 \\ 3 & 1 \end{pmatrix}, \qquad C = \begin{pmatrix} 2 & 4 \\ 1 & 2 \end{pmatrix}$$

それぞれの $ad - bc$ を計算すると次のようになります。

- **$\det A = 2\cdot 3 - 1\cdot 1 = 5 > 0$**：$\mathbf{a}_1 = \begin{pmatrix} 2 \\ 1 \end{pmatrix}$ から $\mathbf{a}_2 = \begin{pmatrix} 1 \\ 3 \end{pmatrix}$ への回転は反時計回り（$\mathbf{e}_1 \to \mathbf{e}_2$ と同じ向き）で、平行四辺形の面積は $5$ です。
- **$\det B = 1\cdot 1 - 2\cdot 3 = -5 < 0$**：$B$ は $A$ の第1列と第2列を入れ替えた行列です。平行四辺形の面積は同じ $5$ ですが、第1列から第2列への向きが時計回りに**反転**したため符号がマイナスになります。
- **$\det C = 2\cdot 2 - 4\cdot 1 = 0$**：第2列が第1列の $2$ 倍（一次従属）なので、平行四辺形は1本の直線につぶれてしまい、面積は $0$ です。

つまり $2\times 2$ の行列式 $ad - bc$ は、2本の列ベクトルが張る平行四辺形の**符号付き面積**（向きを保てば正、反転すれば負、つぶれれば $0$）を表しています。

### 3.2 $3\times 3$ 行列と平行六面体の符号付き体積

[▶ 前編 0:49 から見る](video:linear_algebra_09_1@0:49)

$3\times 3$ 行列 $A = \begin{pmatrix} \mathbf{a}_1 & \mathbf{a}_2 & \mathbf{a}_3 \end{pmatrix}$ では、3本の列ベクトルが $\mathbb{R}^3$ に張る**平行六面体の符号付き体積**に対応します。

- 単位行列 $I_3 = \begin{pmatrix} \mathbf{e}_1 & \mathbf{e}_2 & \mathbf{e}_3 \end{pmatrix}$ が張るのは1辺 $1$ の単位立方体なので、体積は $1$ です。
- 1本の辺を $c$ 倍に伸ばせば体積は $c$ 倍になり、2本の辺が一致して平面につぶれれば体積は $0$ です。
- ある辺 $\mathbf{a}_2$ に別の辺の定数倍 $c\mathbf{a}_1$ を加えて平行四辺形を斜めにずらしても（せん断）、底面積も高さも変わらないため体積は不変です。

たとえば3本の列ベクトル $\mathbf{a}_1 = \begin{pmatrix} 2 \\ 0.5 \\ 0.2 \end{pmatrix},\ \mathbf{a}_2 = \begin{pmatrix} 0.4 \\ 2 \\ 0.3 \end{pmatrix},\ \mathbf{a}_3 = \begin{pmatrix} 0.5 \\ 0.4 \\ 1.8 \end{pmatrix}$ を並べた行列の行列式は $6.507$（$= \frac{6507}{1000}$）となり、単位立方体が体積 $6.507$ 倍の平行六面体へ移ることを表します（第7節の図3）。

### 3.3 講義の主例：3×3 行列の行列式と逆行列の予習

第04回で掃き出し法によって逆行列を求めた $3\times 3$ 行列を再び見ておきましょう（詳しい計算法は第5節・第8節で学びます）。

$$A = \begin{pmatrix} 1 & 2 & 3 \\ 0 & 1 & 4 \\ 5 & 6 & 0 \end{pmatrix}$$

この行列の行列式は $\det A = 1 \neq 0$ であり、正則です。しかも後に定義する余因子行列 $\operatorname{adj} A$ を作ると $\operatorname{adj} A = \begin{pmatrix} -24 & 18 & 5 \\ 20 & -15 & -4 \\ -5 & 4 & 1 \end{pmatrix}$ となり、$\det A = 1$ なのでそのまま $A^{-1}$ と一致します。

## 4. 定義・基本概念

体 $K$（実数体 $\mathbb{R}$ または複素数体 $\mathbb{C}$）の成分をもつ $n\times n$ 正方行列全体の集合を $M_n(K)$ と書きます。行列式は**正方行列に対してのみ**定義されます。

### 4.1 列についての3性質 (D1)〜(D3)

[▶ 前編 1:00 から見る](video:linear_algebra_09_1@1:00)

$n\times n$ 行列 $A = \begin{pmatrix} \mathbf{a}_1 & \mathbf{a}_2 & \cdots & \mathbf{a}_n \end{pmatrix}$ に対し、列ベクトル $\mathbf{a}_1, \dots, \mathbf{a}_n \in K^n$ の関数 $D(\mathbf{a}_1, \dots, \mathbf{a}_n) \in K$ を考えます。符号付き体積の直感を抽象化すると、次の3つの公理が得られます。

:::definition 行列式の特徴づけ（公理 (D1)〜(D3)）
写像 $D : M_n(K) \to K$ が次の3性質を満たすとき、$D$ を**行列式**（determinant）と呼び、$\det A$ と書く。

- **(D1) 多重線形性（multilinearity）**：他の $n-1$ 本の列を固定したとき、各第 $j$ 列（$1 \le j \le n$）について線形である。すなわち、任意の $\mathbf{u}, \mathbf{v} \in K^n$ と $c \in K$ に対して
  $$D(\dots, \mathbf{u} + \mathbf{v}, \dots) = D(\dots, \mathbf{u}, \dots) + D(\dots, \mathbf{v}, \dots)$$
  $$D(\dots, c\mathbf{u}, \dots) = c\, D(\dots, \mathbf{u}, \dots)$$
- **(D2) 交代性（alternating property）**：ある異なる2つの列が等しい（$p \neq q$ で $\mathbf{a}_p = \mathbf{a}_q$）ならば
  $$D(\mathbf{a}_1, \dots, \mathbf{a}_n) = 0$$
- **(D3) 正規化（normalization）**：単位行列 $I = \begin{pmatrix} \mathbf{e}_1 & \cdots & \mathbf{e}_n \end{pmatrix}$ に対して
  $$D(I) = 1$$
:::

この時点では「(D1)〜(D3) を満たす写像が本当に存在するか」「存在するとしてただ1つに決まるか」はまだ明らかではありません。それを完全に確定するのが、次小節の「置換と符号」を使った**ライプニッツの公式**です。

### 4.2 置換と符号 $\operatorname{sgn}\sigma$

[▶ 前編 2:15 から見る](video:linear_algebra_09_1@2:15)

:::definition 対称群 $S_n$・互換・転倒数・符号 $\operatorname{sgn}\sigma$
1. 集合 $\{1, 2, \dots, n\}$ から自分自身への全単射（並べ替え）を $n$ 次の**置換**（permutation）といい、その全体の集合を**対称群** $S_n$ と書く。$S_n$ の要素数は $n!$ 個である。
2. 異なる2つの数 $p, q$ だけを入れ替え、他の数を動かさない置換を**互換**（transposition）といい、$(p\ q)$ と表す。
3. 置換 $\sigma \in S_n$ に対し、大小関係が逆転している組 $(i, j)$ の個数
   $$t(\sigma) := \#\{(i, j) \mid 1 \le i < j \le n,\ \sigma(i) > \sigma(j)\}$$
   を $\sigma$ の**転倒数**（inversion number）という。
4. $\sigma$ の**符号**（sign）を次で定義する（値は $+1$ か $-1$）。
   $$\operatorname{sgn}\sigma := (-1)^{t(\sigma)}$$
   $\operatorname{sgn}\sigma = +1$ の置換を**偶置換**、$\operatorname{sgn}\sigma = -1$ の置換を**奇置換**という。
:::

:::theorem 置換の符号の基本性質
[▶ 前編 2:43 から見る](video:linear_algebra_09_1@2:43)

任意の $\sigma, \tau \in S_n$ に対して次が成り立つ。

1. **乗法性**：$\operatorname{sgn}(\sigma\tau) = (\operatorname{sgn}\sigma)(\operatorname{sgn}\tau)$（証明は講義と同じく省略する）
2. **互換の符号**：任意の互換 $\tau = (p\ q)$ に対し、$\operatorname{sgn}\tau = -1$
3. **逆置換の符号**：$\operatorname{sgn}(\sigma^{-1}) = \operatorname{sgn}\sigma$
:::

互換の符号が必ず $-1$ になることは直接数えられます。$p < q$ とすると、$\tau = (p\ q)$ で逆転するペアは、$p$ と $q$ の間にある $k$（$p < k < q$、個数は $q - p - 1$ 個）について $(p, k)$ と $(k, q)$ の2組ずつ、それに $(p, q)$ 自身の1組を加えた合計 $2(q - p - 1) + 1$ 個（必ず奇数）だからです。また乗法性から $1 = \operatorname{sgn}(\mathrm{id}) = \operatorname{sgn}(\sigma\sigma^{-1}) = (\operatorname{sgn}\sigma)(\operatorname{sgn}\sigma^{-1})$ となり、値が $\pm 1$ なので直ちに $\operatorname{sgn}(\sigma^{-1}) = \operatorname{sgn}\sigma$ が従います。

:::example $S_3$（$3! = 6$ 個）の置換と符号
$\sigma$ を並び $(\sigma(1), \sigma(2), \sigma(3))$ で表すと、$S_3$ の全6元は次の通りです。

| 並び $(\sigma(1), \sigma(2), \sigma(3))$ | 逆転ペア $(i<j,\ \sigma(i)>\sigma(j))$ | 転倒数 $t(\sigma)$ | $\operatorname{sgn}\sigma$ |
|---|---|---|---|
| $(1, 2, 3)$（恒等置換 $\mathrm{id}$） | なし | $0$ | $+1$ |
| $(2, 3, 1)$ | $(1,3), (2,3)$ | $2$ | $+1$ |
| $(3, 1, 2)$ | $(1,2), (1,3)$ | $2$ | $+1$ |
| $(2, 1, 3)$（互換 $(1\ 2)$） | $(1,2)$ | $1$ | $-1$ |
| $(1, 3, 2)$（互換 $(2\ 3)$） | $(2,3)$ | $1$ | $-1$ |
| $(3, 2, 1)$（互換 $(1\ 3)$） | $(1,2), (1,3), (2,3)$ | $3$ | $-1$ |
:::

### 4.3 小行列式・余因子・余因子行列

:::definition 小行列式・余因子・余因子行列
$n\times n$ 行列 $A = (a_{ij})$（$n \ge 2$）に対して、次を定義する。

1. $A$ から第 $i$ 行と第 $j$ 列を取り除いて得られる $(n-1)\times(n-1)$ 小行列の行列式を $(i, j)$ **小行列式**（minor）といい、$M_{ij}$ と書く。
2. 小行列式にチェッカーボード状の符号 $(-1)^{i+j}$ を付けた量
   $$\Delta_{ij} := (-1)^{i+j} M_{ij}$$
   を $A$ の $(i, j)$ **余因子**（cofactor）という。
3. $(i, j)$ 成分が $\Delta_{ji}$（**添字が転置されている**）である $n\times n$ 行列を $A$ の**余因子行列**（adjugate matrix）といい、$\operatorname{adj} A$（または $\tilde{A}$）と書く。
   $$(\operatorname{adj} A)_{ij} := \Delta_{ji}, \qquad \text{すなわち}\quad \operatorname{adj} A = (\Delta_{ij})^{\mathsf T}$$
:::

:::warning 余因子行列の添字は転置する
余因子行列 $\operatorname{adj} A$ の $(i, j)$ 成分は $\Delta_{ij}$ ではなく **$\Delta_{ji}$** です。$2\times 2$ 行列 $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$ で確かめると、余因子は $\Delta_{11}=d,\ \Delta_{12}=-c,\ \Delta_{21}=-b,\ \Delta_{22}=a$ なので、転置して初めて
$$\operatorname{adj} A = \begin{pmatrix} \Delta_{11} & \Delta_{21} \\ \Delta_{12} & \Delta_{22} \end{pmatrix} = \begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$$
となり、第04回で学んだ $2\times 2$ 逆行列公式の分子と一致します。転置を忘れると $A\cdot\operatorname{adj} A = (\det A)I$ が成り立ちません。
:::

## 5. 定理・公式

本章で証明し使いこなす主要定理を一覧にします（証明はすべて第6節）。

### 5.1 (D1)(D2) の帰結とライプニッツの公式（存在と一意性）

:::theorem (D1)(D2) からの3つの帰結
[▶ 前編 1:26 から見る](video:linear_algebra_09_1@1:26)

写像 $D : M_n(K) \to K$ が多重線形性 (D1) と交代性 (D2) を満たすならば、次が成り立つ。

1. **列交換で符号反転**：異なる2列 $\mathbf{a}_p, \mathbf{a}_q$ を入れ替えると、値は $-1$ 倍になる。
2. **他列の定数倍を加えても不変**：$p \neq q$ と定数 $c \in K$ に対し、第 $p$ 列に第 $q$ 列の $c$ 倍を加えても値は変わらない（[▶ 前編 1:47 から見る](video:linear_algebra_09_1@1:47)）。
   $$D(\dots, \mathbf{a}_p + c\mathbf{a}_q, \dots) = D(\dots, \mathbf{a}_p, \dots)$$
3. **一次従属なら $0$**：列ベクトル $\mathbf{a}_1, \dots, \mathbf{a}_n$ が一次従属（特に零列を含む場合）ならば $D(\mathbf{a}_1, \dots, \mathbf{a}_n) = 0$（[▶ 前編 1:59 から見る](video:linear_algebra_09_1@1:59)）。
:::

:::theorem 行列式の存在と一意性（ライプニッツの公式）
[▶ 前編 2:56 から見る](video:linear_algebra_09_1@2:56)

公理 (D1)〜(D3) を満たす関数 $\det : M_n(K) \to K$ は**ただ1つ存在し**、任意の $A = (a_{ij}) \in M_n(K)$ に対して次式（**ライプニッツの公式**）で与えられる。

$$\det A = \sum_{\sigma \in S_n} (\operatorname{sgn}\sigma)\, a_{\sigma(1)1} a_{\sigma(2)2} \cdots a_{\sigma(n)n}$$

より一般に、(D1) と (D2) を満たす任意の関数 $D : M_n(K) \to K$ は、$D(A) = D(I)\,\det A$ を満たす。
:::

### 5.2 $2\times 2$・$3\times 3$（サラスの方法）と三角行列

ライプニッツの公式を小さいサイズに適用すると、見慣れた公式がすべて再現されます。

- **$n = 2$**（[▶ 前編 4:30 から見る](video:linear_algebra_09_1@4:30)）：$S_2$ は $2! = 2$ 個（$\mathrm{id}$ で $+1$、互換 $(1\ 2)$ で $-1$）なので
  $$\det\begin{pmatrix} a & b \\ c & d \end{pmatrix} = ad - bc$$
- **$n = 3$（サラスの方法）**（[▶ 前編 4:39 から見る](video:linear_algebra_09_1@4:39)）：$S_3$ は $3! = 6$ 個（偶置換3個・奇置換3個）なので
  $$\det\begin{pmatrix} a_{11} & a_{12} & a_{13} \\ a_{21} & a_{22} & a_{23} \\ a_{31} & a_{32} & a_{33} \end{pmatrix} = a_{11}a_{22}a_{33} + a_{12}a_{23}a_{31} + a_{13}a_{21}a_{32} - a_{13}a_{22}a_{31} - a_{11}a_{23}a_{32} - a_{12}a_{21}a_{33}$$
  右下がりの斜め3本の積を足し、左下がりの斜め3本の積を引く覚え方を**サラスの方法**（Rule of Sarrus）といいます（第7節の図4）。

:::warning サラスの方法は 3×3 行列限定！
サラスの方法を $4\times 4$ 以上の行列にそのまま当てはめることは**絶対にできません**。$4\times 4$ で斜め掛けをすると左右合わせて $4 + 4 = 8$ 項しか出ませんが、ライプニッツの公式には $4! = 24$ 項あるため $16$ 項も抜けてしまいます。$4\times 4$ 以上では、次の上三角化（基本変形）や余因子展開を使って計算します。
:::

:::theorem 三角行列の行列式
[▶ 前編 5:06 から見る](video:linear_algebra_09_1@5:06)

上三角行列（対角線より下がすべて $0$）または下三角行列（対角線より上がすべて $0$）の行列式は、**対角成分の積**に等しい。

$$\det\begin{pmatrix} a_{11} & * & \cdots & * \\ 0 & a_{22} & \cdots & * \\ \vdots & \vdots & \ddots & \vdots \\ 0 & 0 & \cdots & a_{nn} \end{pmatrix} = a_{11} a_{22} \cdots a_{nn}$$
:::

### 5.3 転置不変性と行・列基本変形

:::theorem 転置不変性
[▶ 後編 0:09 から見る](video:linear_algebra_09_2@0:09)

任意の正方行列 $A \in M_n(K)$ に対して
$$\det(A^{\mathsf T}) = \det A$$
:::

この定理により、行と列の役割は完全に対称になります。したがって**行についても (D1)〜(D3) が成り立ち**、行基本変形と列基本変形の両方を自由に組み合わせて行列式を計算できます（[▶ 後編 0:35 から見る](video:linear_algebra_09_2@0:35)）。

| 基本変形（行または列） | 行列式の変化 | 対応する基本行列 $E$ の行列式 |
|---|---|---|
| ① 2つの行（列）を入れ替える | $-1$ 倍 | $\det P_{ij} = -1$ |
| ② 1つの行（列）を $c$ 倍する（$c \neq 0$） | $c$ 倍 | $\det D_i(c) = c$ |
| ③ ある行（列）に他の行（列）の $c$ 倍を加える | **変わらない** | $\det E_{ij}(c) = 1$ |

### 5.4 積公式・正則性の判定・相似不変性

:::theorem 積公式（乗法性）
[▶ 後編 0:47 から見る](video:linear_algebra_09_2@0:47)

同じサイズの正方行列 $A, B \in M_n(K)$ に対して
$$\det(AB) = (\det A)(\det B)$$
:::

幾何学的には、「変換 $B$ で体積が $\det B$ 倍になり、続けて変換 $A$ でさらに $\det A$ 倍になるので、合成 $AB$ の体積拡大率は積 $(\det A)(\det B)$ になる」という事実を厳密に言い表しています。

:::theorem 正則性の判定と逆行列・相似不変性
[▶ 後編 1:41 から見る](video:linear_algebra_09_2@1:41)

正方行列 $A \in M_n(K)$ に対して次が成り立つ。

1. **正則性の判定**：$A$ が正則 $\iff \det A \neq 0$。
2. **逆行列の行列式**：$A$ が正則ならば
   $$\det(A^{-1}) = \frac{1}{\det A}$$
3. **相似不変性**（[▶ 後編 2:26 から見る](video:linear_algebra_09_2@2:26)）：任意の正則行列 $P \in M_n(K)$ に対して
   $$\det(P^{-1}AP) = \det A$$
:::

相似不変性により、線形変換 $f : V \to V$ の表現行列の行列式は基底の選び方によらない（well-defined である）ことが確定し、第08回で予告した3つ目の相似不変量が完成します。

### 5.5 余因子展開・余因子行列・クラメルの公式

:::theorem 余因子展開（ラプラス展開）
[▶ 後編 2:39 から見る](video:linear_algebra_09_2@2:39)

任意の $n\times n$ 行列 $A = (a_{ij})$ について、任意の第 $j$ 列または任意の第 $i$ 行に沿って次が成り立つ。

$$\det A = \sum_{i=1}^{n} a_{ij}\Delta_{ij} \quad (\text{第 } j \text{ 列に沿った展開}), \qquad \det A = \sum_{j=1}^{n} a_{ij}\Delta_{ij} \quad (\text{第 } i \text{ 行に沿った展開})$$
:::

計算の実務では、**$0$ が最も多い行または列を選んで展開する**と、計算すべき小行列式の個数を劇的に減らせます。

:::theorem 余因子行列の基本関係式・逆行列の公式・クラメルの公式
[▶ 後編 3:28 から見る](video:linear_algebra_09_2@3:28)

任意の $n\times n$ 行列 $A$ に対して次が成り立つ。

1. **基本関係式**（$A$ が正則でなくても成立）：
   $$A\cdot \operatorname{adj} A = (\operatorname{adj} A)\cdot A = (\det A)\,I$$
2. **逆行列の明示公式**（[▶ 後編 4:04 から見る](video:linear_algebra_09_2@4:04)）：$\det A \neq 0$ のとき
   $$A^{-1} = \frac{1}{\det A}\,\operatorname{adj} A$$
3. **クラメルの公式（Cramer's rule）**：$\det A \neq 0$ のとき、連立一次方程式 $A\mathbf{x} = \mathbf{b}$ の唯一の解 $\mathbf{x} = (x_1, \dots, x_n)^{\mathsf T}$ は次で与えられる。
   $$x_j = \frac{\det A_j}{\det A} \qquad (j = 1, 2, \dots, n)$$
   ここで $A_j$ は、$A$ の第 $j$ 列だけを右辺ベクトル $\mathbf{b}$ で置き換えた $n\times n$ 行列である。
:::

:::warning よくある誤り：行列の和とスカラー倍
[▶ 後編 5:21 から見る](video:linear_algebra_09_2@5:21)

- **誤り1**：$\det(A + B) = \det A + \det B$ は**一般に成り立ちません**。たとえば $2\times 2$ で $A = B = I_2$ とすると
  $$\det(I_2 + I_2) = \det(2I_2) = 4 \neq 2 = \det I_2 + \det I_2$$
  行列式は「**他の列を固定したときの各列について**線形（多重線形）」であり、行列全体の和について線形ではありません。
- **誤り2**：$\det(cA) = c\det A$ ではなく、**$\det(cA) = c^n \det A$** です（$n$ 本の列すべてから $c$ が1回ずつ外に出る。演習の問3で証明します）。
:::

## 6. 導出・証明

講義で扱ったすべての証明を、省略せずに順に追いかけます。公理 (D1)〜(D3) から始まって、ライプニッツの公式・転置・積公式・正則性・余因子展開・クラメルの公式までが1本の論理の鎖でつながっていることに注目してください。

### 6.1 (D1)(D2) からの3つの帰結の証明

:::proof 帰結1（列交換で符号反転）・帰結2（他列の定数倍加算で不変）・帰結3（一次従属なら $0$）
$D$ は (D1)・(D2) を満たすとする。簡単のため、着目する異なる2列（第 $p$ 列と第 $q$ 列、$p < q$）以外の列は固定して省略し、$D(\dots, \mathbf{u}, \dots, \mathbf{v}, \dots)$ と書く。

1. **列交換で符号反転**：第 $p$ 列と第 $q$ 列をともに $\mathbf{a}_p + \mathbf{a}_q$ にした行列式は、(D2) より $0$ である。これに (D1) を2回適用して展開すると
   $$0 = D(\dots, \mathbf{a}_p + \mathbf{a}_q, \dots, \mathbf{a}_p + \mathbf{a}_q, \dots)$$
   $$= D(\dots, \mathbf{a}_p, \dots, \mathbf{a}_p, \dots) + D(\dots, \mathbf{a}_p, \dots, \mathbf{a}_q, \dots) + D(\dots, \mathbf{a}_q, \dots, \mathbf{a}_p, \dots) + D(\dots, \mathbf{a}_q, \dots, \mathbf{a}_q, \dots)$$
   第1項と第4項は同じ列を2本含むので (D2) より $0$ である。したがって
   $$D(\dots, \mathbf{a}_q, \dots, \mathbf{a}_p, \dots) = -D(\dots, \mathbf{a}_p, \dots, \mathbf{a}_q, \dots)$$

2. **他列の定数倍を加えても不変**：(D1) で第 $p$ 列を分け、(D2) を用いると
   $$D(\dots, \mathbf{a}_p + c\mathbf{a}_q, \dots, \mathbf{a}_q, \dots) = D(\dots, \mathbf{a}_p, \dots, \mathbf{a}_q, \dots) + c\,D(\dots, \mathbf{a}_q, \dots, \mathbf{a}_q, \dots) = D(\dots, \mathbf{a}_p, \dots, \mathbf{a}_q, \dots)$$

3. **一次従属なら $0$**：列ベクトル $\mathbf{a}_1, \dots, \mathbf{a}_n$ が一次従属ならば、ある第 $p$ 列が他の列の線形結合 $\mathbf{a}_p = \sum_{j \neq p} c_j \mathbf{a}_j$ で表せる。帰結2を繰り返して第 $p$ 列から $\sum_{j \neq p} c_j \mathbf{a}_j$ を引けば第 $p$ 列は零ベクトル $\mathbf{0}$ になる。ある列が $\mathbf{0} = 0\cdot \mathbf{0}$ のとき、(D1) のスカラー倍より
   $$D(\dots, \mathbf{0}, \dots) = 0 \cdot D(\dots, \mathbf{0}, \dots) = 0$$
   となる（あるいは $\mathbf{a}_p$ に $\sum_{j\neq p} c_j \mathbf{a}_j$ を代入して (D1) で展開しても、すべての項に重複列が現れて (D2) より $0$ である）。∎
:::

### 6.2 ライプニッツの公式の一意性と存在の証明

:::proof 一意性：(D1)(D2) を満たす関数 $D$ は $D(A) = D(I)\det A$ に限る
$D : M_n(K) \to K$ が (D1)・(D2) を満たすとする。$A$ の各第 $j$ 列を標準基底 $\mathbf{e}_1, \dots, \mathbf{e}_n$ で
$$\mathbf{a}_j = \sum_{i_j = 1}^{n} a_{i_j j}\mathbf{e}_{i_j} \qquad (j = 1, \dots, n)$$
と表し、(D1) を第1列から第 $n$ 列まで順にすべて適用して展開すると、$n^n$ 個の項の和が得られる。
$$D(\mathbf{a}_1, \dots, \mathbf{a}_n) = \sum_{i_1=1}^{n}\cdots\sum_{i_n=1}^{n} a_{i_1 1} a_{i_2 2}\cdots a_{i_n n}\, D(\mathbf{e}_{i_1}, \mathbf{e}_{i_2}, \dots, \mathbf{e}_{i_n})$$
ここで $(i_1, \dots, i_n)$ の中に同じ数が2回以上現れれば、$D(\mathbf{e}_{i_1}, \dots, \mathbf{e}_{i_n})$ に等しい列が2本あるので (D2) より $0$ になる。したがって生き残るのは、$j \mapsto i_j$ が $\{1, \dots, n\}$ の全単射、すなわち**置換 $\sigma \in S_n$**（$i_j = \sigma(j)$）になる $n!$ 個の項だけである。

次に $D(\mathbf{e}_{\sigma(1)}, \mathbf{e}_{\sigma(2)}, \dots, \mathbf{e}_{\sigma(n)})$ を評価する。隣り合う2列の交換によって逆転ペア（$p < q$ で $\sigma(p) > \sigma(q)$）を1つずつ解消していくと、ちょうど転倒数 $t(\sigma)$ 回の列交換で単位行列 $I = (\mathbf{e}_1, \dots, \mathbf{e}_n)$ に戻る。帰結1より列交換1回ごとに符号が $-1$ 倍されるので、
$$D(\mathbf{e}_{\sigma(1)}, \dots, \mathbf{e}_{\sigma(n)}) = (-1)^{t(\sigma)} D(\mathbf{e}_1, \dots, \mathbf{e}_n) = (\operatorname{sgn}\sigma)\, D(I)$$
ゆえに、
$$D(A) = D(I)\sum_{\sigma \in S_n} (\operatorname{sgn}\sigma)\, a_{\sigma(1)1} a_{\sigma(2)2}\cdots a_{\sigma(n)n}$$
さらに (D3) の $D(I) = 1$ を課せば、$D(A)$ はライプニッツの公式に一意に定まる。∎
:::

次に、このライプニッツの公式で実際に定義した関数が (D1)〜(D3) を本当に満たすこと（存在）を確かめます。

:::proof 存在：ライプニッツの公式で定義した関数は (D1)〜(D3) を満たす
[▶ 前編 3:51 から見る](video:linear_algebra_09_1@3:51)

$$D(A) := \sum_{\sigma \in S_n} (\operatorname{sgn}\sigma)\, a_{\sigma(1)1} a_{\sigma(2)2}\cdots a_{\sigma(n)n}$$
とおく。

- **(D1) 多重線形性**：各項 $a_{\sigma(1)1}\cdots a_{\sigma(j)j}\cdots a_{\sigma(n)n}$ は、第 $j$ 列の成分 $a_{\sigma(j)j}$ をちょうど1回だけ1次式として含む。よって第 $j$ 列が $\mathbf{u} + \mathbf{v}$ なら分配法則で2つの和に分かれ、$c\mathbf{u}$ なら定数 $c$ がすべての項から外にくくり出せる。
- **(D3) 正規化**：$A = I = (\delta_{ij})$ のとき、積 $\delta_{\sigma(1)1}\cdots \delta_{\sigma(n)n}$ が $0$ でないのは、すべての $j$ で $\sigma(j) = j$、すなわち $\sigma = \mathrm{id}$ のときだけである。よって $D(I) = (\operatorname{sgn}\mathrm{id})\cdot 1\cdots 1 = 1$。
- **(D2) 交代性**：異なる2つの列 $p, q$（$p \neq q$）が等しい、すなわちすべての $i$ で $a_{ip} = a_{iq}$ とする。互換 $\tau = (p\ q)$ を用いて、$S_n$ 全体を偶置換の集合 $A_n$ と奇置換の集合 $S_n \setminus A_n$ に分けると、対応 $\sigma \mapsto \sigma\tau$ は $A_n$ と $S_n \setminus A_n$ の全単射を与える（$\operatorname{sgn}(\sigma\tau) = (\operatorname{sgn}\sigma)(\operatorname{sgn}\tau) = -\operatorname{sgn}\sigma$ だから）。
  このペア $\sigma$ と $\sigma\tau$ の積を比べると、$j \neq p, q$ では $\sigma\tau(j) = \sigma(j)$ であり、$p, q$ の部分も第 $p$ 列と第 $q$ 列が等しい（$a_{ip} = a_{iq}$）ことから
  $$a_{\sigma\tau(p)p}\, a_{\sigma\tau(q)q} = a_{\sigma(q)p}\, a_{\sigma(p)q} = a_{\sigma(q)q}\, a_{\sigma(p)p} = a_{\sigma(p)p}\, a_{\sigma(q)q}$$
  と完全に一致する。したがってペアごとの和は符号だけが逆になり
  $$(\operatorname{sgn}\sigma)\, a_{\sigma(1)1}\cdots a_{\sigma(n)n} + (\operatorname{sgn}\sigma\tau)\, a_{\sigma\tau(1)1}\cdots a_{\sigma\tau(n)n} = 0$$
  全ペアを足し合わせて $D(A) = 0$ を得る。∎
:::

一意性と存在の両方が示されたことで、(D1)〜(D3) を満たす行列式 $\det A$ がただ1つ存在することが完全に確立されました。

### 6.3 三角行列の行列式と転置不変性の証明

:::proof 三角行列の行列式
$A = (a_{ij})$ を上三角行列（$i > j$ で $a_{ij} = 0$）とする。ライプニッツの公式において $\sigma \neq \mathrm{id}$ の項を考える。もしすべての $j$ で $\sigma(j) \le j$ だとすると、$\sum_{j=1}^n \sigma(j) = \sum_{j=1}^n j$ よりすべての $j$ で $\sigma(j) = j$（$\sigma = \mathrm{id}$）とならざるを得ず矛盾する。よって $\sigma \neq \mathrm{id}$ ならば必ずある $j$ で $\sigma(j) > j$ となり、その因子 $a_{\sigma(j)j} = 0$ によって項全体が $0$ になる。

したがって生き残るのは $\sigma = \mathrm{id}$ の1項だけであり、$\det A = (\operatorname{sgn}\mathrm{id})\,a_{11}a_{22}\cdots a_{nn} = a_{11}a_{22}\cdots a_{nn}$。下三角行列（$i < j$ で $a_{ij} = 0$）も、$\sigma \neq \mathrm{id}$ ならある $j$ で $\sigma(j) < j$ となることから全く同様に証明できる。∎
:::

:::proof 転置不変性 $\det(A^{\mathsf T}) = \det A$
$B = A^{\mathsf T}$ とおくと $b_{ij} = a_{ji}$ である。ライプニッツの公式に代入すると
$$\det(A^{\mathsf T}) = \sum_{\sigma \in S_n} (\operatorname{sgn}\sigma)\, b_{\sigma(1)1}\cdots b_{\sigma(n)n} = \sum_{\sigma \in S_n} (\operatorname{sgn}\sigma)\, a_{1,\sigma(1)}\cdots a_{n,\sigma(n)}$$
各項の積 $a_{1,\sigma(1)}\cdots a_{n,\sigma(n)}$ は、第2添字（列番号）が $1, 2, \dots, n$ の昇順になるように掛け算の順序を並べ替えることができる。$\tau := \sigma^{-1}$ とおくと、列番号 $k = \sigma(i)$ に対応する行番号は $i = \sigma^{-1}(k) = \tau(k)$ だから、
$$a_{1,\sigma(1)}\cdots a_{n,\sigma(n)} = a_{\tau(1),1}\, a_{\tau(2),2}\cdots a_{\tau(n),n}$$
さらに $\operatorname{sgn}\sigma = \operatorname{sgn}(\sigma^{-1}) = \operatorname{sgn}\tau$ であり、対応 $\sigma \mapsto \sigma^{-1}$ は $S_n$ 上の全単射なので、$\sigma$ が $S_n$ 全体を動くとき $\tau$ も重複なく $S_n$ 全体を動く。よって
$$\det(A^{\mathsf T}) = \sum_{\tau \in S_n} (\operatorname{sgn}\tau)\, a_{\tau(1),1}\cdots a_{\tau(n),n} = \det A$$
∎
:::

### 6.4 積公式 $\det(AB) = \det A \cdot \det B$ の証明

ライプニッツの公式を展開して直接示すことも可能ですが、6.2 で示した特徴づけ（一意性）を使うと驚くほど簡潔に証明できます。

:::proof 積公式（特徴づけの一意性を用いる証明）
$n\times n$ 行列 $A$ を固定し、$B \in M_n(K)$ の関数
$$D(B) := \det(AB)$$
を定義する。$B = \begin{pmatrix} \mathbf{b}_1 & \cdots & \mathbf{b}_n \end{pmatrix}$ と列表示すると、行列の積の定義から $AB$ の第 $j$ 列は $A\mathbf{b}_j$ である：
$$AB = \begin{pmatrix} A\mathbf{b}_1 & A\mathbf{b}_2 & \cdots & A\mathbf{b}_n \end{pmatrix}$$
この関数 $D(B)$ が $B$ の列ベクトルに関して (D1) と (D2) を満たすことを確かめる。

- **(D1) 多重線形性**：行列の積の線形性より $A(\mathbf{u} + \mathbf{v}) = A\mathbf{u} + A\mathbf{v}$、$A(c\mathbf{u}) = c(A\mathbf{u})$ であり、$\det$ 自身が列について多重線形なので、
  $$D(\dots, \mathbf{u}+\mathbf{v}, \dots) = \det(\dots, A\mathbf{u}+A\mathbf{v}, \dots) = \det(\dots, A\mathbf{u}, \dots) + \det(\dots, A\mathbf{v}, \dots) = D(\dots, \mathbf{u}, \dots) + D(\dots, \mathbf{v}, \dots)$$
  $$D(\dots, c\mathbf{u}, \dots) = \det(\dots, cA\mathbf{u}, \dots) = c\det(\dots, A\mathbf{u}, \dots) = c\,D(\dots, \mathbf{u}, \dots)$$
- **(D2) 交代性**：$B$ の異なる2列が等しい（$\mathbf{b}_p = \mathbf{b}_q$）ならば、$A\mathbf{b}_p = A\mathbf{b}_q$ なので $AB$ も等しい2列をもち、$\det$ の交代性より $D(B) = \det(AB) = 0$。

よって 6.2 の一意性の定理（(D1)・(D2) を満たす関数は $D(B) = D(I)\det B$ に限る）より、任意の $B$ に対して
$$\det(AB) = D(B) = D(I)\det B = \det(AI)\det B = (\det A)(\det B)$$
∎
:::

### 6.5 正則性の判定と相似不変性の証明

:::proof 正則性の判定（$A$ 正則 $\iff \det A \neq 0$）・逆行列・相似不変性
- **$(\Rightarrow)$ 正則 $\implies \det A \neq 0$ および $\det(A^{-1}) = 1/\det A$**：
  $A$ が正則ならば $AA^{-1} = I$ が成り立つ。両辺の行列式をとり積公式と (D3) を用いると、
  $$(\det A)(\det A^{-1}) = \det(AA^{-1}) = \det I = 1$$
  積が $1 \neq 0$ なので $\det A \neq 0$ であり、両辺を $\det A$ で割って $\det(A^{-1}) = \dfrac{1}{\det A}$ を得る。

- **$(\Leftarrow)$ $\det A \neq 0 \implies$ 正則（対偶で証明）**（[▶ 後編 2:05 から見る](video:linear_algebra_09_2@2:05)）：
  対偶「$A$ が正則でない $\implies \det A = 0$」を示す。$A$ に行基本変形を施して簡約階段形 $R$ にすると、対応する基本行列 $E_1, \dots, E_k$ の積で
  $$E_k \cdots E_1 A = R$$
  と書ける。積公式を繰り返し適用すると
  $$(\det E_k)\cdots(\det E_1)(\det A) = \det R$$
  第04回の正則性の同値条件より、$A$ が正則でなければ $R \neq I$ であり、階段形の性質から $R$ の最下行（第 $n$ 行）はすべて $0$ である。転置不変性より行についても多重線形性が成り立つので、零行をもつ $R$ について $\det R = 0$ である。一方、基本行列の行列式は $-1,\ c\,(\neq 0),\ 1$ のいずれかで必ず $0$ でない。したがって $\det A = 0$ となる。

- **相似不変性**：
  正則行列 $P$ に対し、積公式と $\det(P^{-1}) = (\det P)^{-1}$ より
  $$\det(P^{-1}AP) = \det(P^{-1})(\det A)(\det P) = (\det P)^{-1}(\det A)(\det P) = \det A$$
  （スカラーの積は可換なので $(\det P)^{-1}$ と $\det P$ が打ち消し合う）。∎
:::

### 6.6 余因子展開・余因子行列・クラメルの公式の証明

[▶ 後編 3:07 から見る](video:linear_algebra_09_2@3:07)

:::proof 余因子展開の証明
まず、第 $j$ 列を標準基底で $\mathbf{a}_j = \sum_{i=1}^n a_{ij}\mathbf{e}_i$ と展開し、(D1) の多重線形性を用いると
$$\det A = \sum_{i=1}^{n} a_{ij}\, \det\begin{pmatrix} \mathbf{a}_1 & \cdots & \overset{\text{第 }j\text{ 列}}{\mathbf{e}_i} & \cdots & \mathbf{a}_n \end{pmatrix}$$
各 $i$ について、第 $j$ 列が $\mathbf{e}_i$ である行列を $B^{(i,j)}$ とおく。$\mathbf{e}_i$ の唯一の $1$ は $(i, j)$ 成分にある。
- 第 $i$ 行を1つずつ上の行と隣り合わせで交換していくと、ちょうど $i - 1$ 回の行交換で第 $1$ 行へ移り、残りの $n-1$ 行の相対順序は保たれる。
- 続いて第 $j$ 列を1つずつ左の列と隣り合わせで交換していくと、ちょうど $j - 1$ 回の列交換で第 $1$ 列へ移り、残りの $n-1$ 列の相対順序は保たれる。

合計 $(i - 1) + (j - 1) = i + j - 2$ 回の交換で符号は $(-1)^{i+j-2} = (-1)^{i+j}$ 倍され、行列は次のブロック形になる。
$$B^{(i,j)} \longrightarrow \begin{pmatrix} 1 & * \\ \mathbf{0} & A^{(i,j)} \end{pmatrix}$$
ここで $A^{(i,j)}$ は $A$ から第 $i$ 行と第 $j$ 列を除いた $(n-1)\times(n-1)$ 小行列である。このブロック行列にライプニッツの公式を適用すると、第1列で $0$ でない成分は $(1,1)$ 成分の $1$ だけなので $\sigma(1) = 1$ の置換しか残らず、残りの $\{2, \dots, n\}$ の置換全体にわたる和はちょうど $\det A^{(i,j)} = M_{ij}$ に一致する。

したがって $\det B^{(i,j)} = (-1)^{i+j} M_{ij} = \Delta_{ij}$ となり、第 $j$ 列に沿った展開
$$\det A = \sum_{i=1}^{n} a_{ij}\Delta_{ij}$$
が証明された。第 $i$ 行に沿った展開は、$A^{\mathsf T}$ に列展開を適用し、転置不変性 $\det(A^{\mathsf T}) = \det A$ と $(A^{\mathsf T})$ の $(j,i)$ 余因子が $A$ の $(i,j)$ 余因子 $\Delta_{ij}$ に等しいことから直ちに従う。∎
:::

:::proof 余因子行列の関係式 $A\cdot\operatorname{adj} A = (\operatorname{adj} A)\cdot A = (\det A)I$ とクラメルの公式
1. **$A\cdot\operatorname{adj} A = (\det A)I$**：積 $A\cdot\operatorname{adj} A$ の $(i, k)$ 成分は、$(\operatorname{adj} A)_{jk} = \Delta_{kj}$ より
   $$(A\cdot\operatorname{adj} A)_{ik} = \sum_{j=1}^{n} a_{ij}\Delta_{kj}$$
   - **$i = k$ のとき**：$\sum_{j=1}^n a_{ij}\Delta_{ij}$ は第 $i$ 行に沿った余因子展開そのものなので、$\det A$ に等しい。
   - **$i \neq k$ のとき**：$A$ の第 $k$ 行だけを「第 $i$ 行のコピー $(a_{i1}, \dots, a_{in})$」で置き換えた行列 $A'$ を考える。$A'$ と $A$ は第 $k$ 行以外がまったく同じなので、$A'$ の第 $k$ 行に関する余因子は $A$ の $\Delta_{kj}$ と一致する。よって $\sum_{j=1}^n a_{ij}\Delta_{kj}$ は $\det A'$ を第 $k$ 行に沿って余因子展開したものに等しい。しかし $A'$ は第 $i$ 行と第 $k$ 行が完全に等しいため、交代性 (D2)（と転置不変性）より $\det A' = 0$ である。

   以上より $(A\cdot\operatorname{adj} A)_{ik} = (\det A)\delta_{ik}$、すなわち $A\cdot\operatorname{adj} A = (\det A)I$。
   同様に $(\operatorname{adj} A\cdot A)_{kj} = \sum_{i=1}^n \Delta_{ik} a_{ij}$ も、$k = j$ なら第 $j$ 列展開で $\det A$、$k \neq j$ なら第 $k$ 列を第 $j$ 列で置き換えた行列の行列式で $0$ となるため、$(\operatorname{adj} A)\cdot A = (\det A)I$ が成り立つ。

2. **逆行列の公式とクラメルの公式**：
   $\det A \neq 0$ のとき、上の両辺を $\det A$ で割れば $A\left(\frac{1}{\det A}\operatorname{adj} A\right) = \left(\frac{1}{\det A}\operatorname{adj} A\right)A = I$ なので、逆行列の一意性より
   $$A^{-1} = \frac{1}{\det A}\,\operatorname{adj} A$$
   したがって連立一次方程式 $A\mathbf{x} = \mathbf{b}$ の唯一の解は $\mathbf{x} = A^{-1}\mathbf{b} = \frac{1}{\det A}(\operatorname{adj} A)\mathbf{b}$ である。右辺のベクトル $(\operatorname{adj} A)\mathbf{b}$ の第 $j$ 成分を計算すると、$(\operatorname{adj} A)_{ji} = \Delta_{ij}$ より
   $$\bigl((\operatorname{adj} A)\mathbf{b}\bigr)_j = \sum_{i=1}^{n} \Delta_{ij} b_i = \sum_{i=1}^{n} b_i \Delta_{ij}$$
   これは、$A$ の第 $j$ 列を $\mathbf{b}$ で置き換えた行列 $A_j$ を第 $j$ 列に沿って余因子展開した式そのものである（第 $j$ 列以外の成分が変わらないため、第 $j$ 列の余因子 $\Delta_{ij}$ は $A$ と $A_j$ で一致する）。よって $\bigl((\operatorname{adj} A)\mathbf{b}\bigr)_j = \det A_j$ となり、
   $$x_j = \frac{\det A_j}{\det A} \qquad (j = 1, \dots, n)$$
   を得る。∎
:::

## 7. 図解・グラフ

行列式の公理や計算法の幾何学的・視覚的な意味を4枚の図で整理します。

:::figure{src="figures/signed_area_2d.svg" alt="単位正方形が2×2行列 A, B, C によって移る様子を示す3パネル図。det A = +5 は向き保存、det B = -5 は列交換で向き反転、det C = 0 は一直線につぶれて面積 0。"}
**図1** $2\times 2$ 行列の符号付き面積。破線が元の単位正方形 $[0,1]^2$。左：$A = \begin{pmatrix} 2 & 1 \\ 1 & 3 \end{pmatrix}$ は $\mathbf{a}_1 \to \mathbf{a}_2$ が反時計回りで $\det A = +5$。中：列を入れ替えた $B = \begin{pmatrix} 1 & 2 \\ 3 & 1 \end{pmatrix}$ は同じ面積 $5$ だが向きが時計回りに反転し $\det B = -5$。右：一次従属な $C = \begin{pmatrix} 2 & 4 \\ 1 & 2 \end{pmatrix}$ は一直線につぶれて $\det C = 0$。
:::

:::figure{src="figures/shear_invariance.svg" alt="左はせん断変形 a2 → a2 + c a1 で底辺と高さが変わらず面積が4のまま不変になる図。右は1列を2倍すると面積2倍、両列を2倍すると面積が 2^2 = 4 倍になる図。"}
**図2** 基本変形と公理 (D1) の幾何学。左（せん断）：$\mathbf{a}_2$ に $c\mathbf{a}_1$ を加えても平行四辺形の底辺と高さ $h=2$ は変わらないため面積 $4$ は不変（帰結2）。右（スカラー倍）：1列だけ $2$ 倍すると面積は $2$ 倍だが、行列全体を $2$ 倍（2列とも $2$ 倍）すると面積は $2^2 = 4$ 倍になる（$\det(cA) = c^n \det A$）。
:::

:::figure{src="figures/parallelepiped_3d.svg" alt="3次元空間で3本の列ベクトル a1, a2, a3 が張る平行六面体と点線の単位立方体。体積は det A = 6.507。"}
**図3** $3\times 3$ 行列の列ベクトル $\mathbf{a}_1=(2,0.5,0.2)^{\mathsf T},\ \mathbf{a}_2=(0.4,2,0.3)^{\mathsf T},\ \mathbf{a}_3=(0.5,0.4,1.8)^{\mathsf T}$ が張る平行六面体（点線は単位立方体）。符号付き体積は $\det A = \frac{6507}{1000} = 6.507$ である。
:::

:::figure{src="figures/sarrus_diagram.svg" alt="3×3行列の右に第1列と第2列を書き写し、右下斜め3本を青実線プラス、左下斜め3本を赤破線マイナスで結んだサラスの方法の図。3×3限定と明記。"}
**図4** $3\times 3$ のサラスの方法。第1列・第2列を右に書き写し、青実線（右下3本）の積を足して赤破線（左下3本）の積を引く。$3! = 6$ 項すべてを尽くすのは **$3\times 3$ 限定**であり、$4\times 4$（$4! = 24$ 項）には使えない。
:::

## 8. 応用例

### 8.1 主例：余因子展開と余因子行列による逆行列（第04回の回収）

[▶ 後編 4:40 から見る](video:linear_algebra_09_2@4:40)

:::example $A = \begin{pmatrix} 1 & 2 & 3 \\ 0 & 1 & 4 \\ 5 & 6 & 0 \end{pmatrix}$ の $\det A$ と $\operatorname{adj} A = A^{-1}$
1. **第1行に沿った余因子展開**で $\det A$ を求めます。
   $$\det A = 1\cdot\det\begin{pmatrix} 1 & 4 \\ 6 & 0 \end{pmatrix} - 2\cdot\det\begin{pmatrix} 0 & 4 \\ 5 & 0 \end{pmatrix} + 3\cdot\det\begin{pmatrix} 0 & 1 \\ 5 & 6 \end{pmatrix}$$
   $$= 1(0 - 24) - 2(0 - 20) + 3(0 - 5) = -24 + 40 - 15 = 1$$
2. **9個すべての余因子 $\Delta_{ij} = (-1)^{i+j} M_{ij}$** を計算します。
   - 第1行：$\Delta_{11} = +(0-24) = -24$、$\Delta_{12} = -(0-20) = 20$、$\Delta_{13} = +(0-5) = -5$
   - 第2行：$\Delta_{21} = -(0-18) = 18$、$\Delta_{22} = +(0-15) = -15$、$\Delta_{23} = -(6-10) = 4$
   - 第3行：$\Delta_{31} = +(8-3) = 5$、$\Delta_{32} = -(4-0) = -4$、$\Delta_{33} = +(1-0) = 1$
3. **転置して**余因子行列 $\operatorname{adj} A$ を作ります。$\det A = 1$ なのでそのまま $A^{-1}$ です。
   $$A^{-1} = \frac{1}{1}\operatorname{adj} A = \begin{pmatrix} \Delta_{11} & \Delta_{21} & \Delta_{31} \\ \Delta_{12} & \Delta_{22} & \Delta_{32} \\ \Delta_{13} & \Delta_{23} & \Delta_{33} \end{pmatrix} = \begin{pmatrix} -24 & 18 & 5 \\ 20 & -15 & -4 \\ -5 & 4 & 1 \end{pmatrix}$$

第04回で掃き出し法 $[A\mid I] \to [I\mid A^{-1}]$ によって求めた逆行列と完全に一致します。また、整数行列で $\det A = \pm 1$ ならば $A^{-1} = \pm\operatorname{adj} A$ も必ず整数行列になることが、公式 $A^{-1} = \frac{1}{\det A}\operatorname{adj} A$ から一目でわかります。
:::

### 8.2 クラメルの公式の数値例と計算量の比較

:::example クラメルの公式による $3$ 元連立一次方程式の解法
次の連立一次方程式 $A\mathbf{x} = \mathbf{b}$ をクラメルの公式で解きます。
$$A = \begin{pmatrix} 2 & 1 & -1 \\ 1 & 3 & 2 \\ 3 & -1 & 1 \end{pmatrix}, \qquad \mathbf{b} = \begin{pmatrix} 1 \\ 13 \\ 4 \end{pmatrix}$$

まず $\det A$ をサラスの方法（または第1行展開）で求めます。
$$\det A = 2(3 + 2) - 1(1 - 6) + (-1)(-1 - 9) = 10 + 5 + 10 = 25 \neq 0$$
次に各列を $\mathbf{b}$ で置き換えた行列 $A_1, A_2, A_3$ の行列式を計算します。
$$\det A_1 = \det\begin{pmatrix} 1 & 1 & -1 \\ 13 & 3 & 2 \\ 4 & -1 & 1 \end{pmatrix} = 1(3+2) - 1(13-8) - 1(-13-12) = 5 - 5 + 25 = 25$$
$$\det A_2 = \det\begin{pmatrix} 2 & 1 & -1 \\ 1 & 13 & 2 \\ 3 & 4 & 1 \end{pmatrix} = 2(13-8) - 1(1-6) - 1(4-39) = 10 + 5 + 35 = 50$$
$$\det A_3 = \det\begin{pmatrix} 2 & 1 & 1 \\ 1 & 3 & 13 \\ 3 & -1 & 4 \end{pmatrix} = 2(12+13) - 1(4-39) + 1(-1-9) = 50 + 35 - 10 = 75$$
よって唯一の解は
$$x_1 = \frac{25}{25} = 1, \qquad x_2 = \frac{50}{25} = 2, \qquad x_3 = \frac{75}{25} = 3$$
:::

**実務上の使い分け（計算量）**：クラメルの公式や余因子行列は、文字（パラメータ）を含む $2\times 2$・$3\times 3$ の解を明示式で表したり、理論証明（解が係数について有理関数・連続関数であることの証明など）をしたりするときに絶大な力を発揮します。一方、大きなサイズ $n$ の数値計算では、定義通りの余因子展開は $O(n!)$ の演算が必要で $n = 20$ でも現実的な時間では終わりません。数値計算では、行基本変形による三角化（LU 分解・掃き出し法、計算量 $O(n^3)$）を使います。

### 8.3 他分野とのつながり：重積分のヤコビアン・外積・固有値

- **大学微分積分（重積分の変数変換とヤコビアン）**：多変数の $C^1$ 級座標変換 $\varphi$ は、微小領域の上ではヤコビ行列 $J$ による1次変換で近似できます。したがって微小面積・微小体積の拡大率はちょうど行列式の絶対値 **$|\det J|$** になります。詳しくは大学微分積分の教材 [変数変換とヤコビアン](text:calc_11_change_of_variables)（[変数変換とヤコビアン](node:change_of_variables)）で学びます。代表的な2例は次の通りです。
  - **2次元極座標** $x = r\cos\theta,\ y = r\sin\theta$（$r \ge 0$）：
    $$\det J(r, \theta) = \det\begin{pmatrix} \cos\theta & -r\sin\theta \\ \sin\theta & r\cos\theta \end{pmatrix} = r(\cos^2\theta + \sin^2\theta) = r \implies dx\,dy = r\,dr\,d\theta$$
  - **3次元球座標（物理規約）** $x = r\sin\theta\cos\varphi,\ y = r\sin\theta\sin\varphi,\ z = r\cos\theta$（$r \ge 0,\ 0 \le \theta \le \pi$）：
    $$\det J(r, \theta, \varphi) = \det\begin{pmatrix} \sin\theta\cos\varphi & r\cos\theta\cos\varphi & -r\sin\theta\sin\varphi \\ \sin\theta\sin\varphi & r\cos\theta\sin\varphi & r\sin\theta\cos\varphi \\ \cos\theta & -r\sin\theta & 0 \end{pmatrix} = r^2\sin\theta \implies dx\,dy\,dz = r^2\sin\theta\,dr\,d\theta\,d\varphi$$
- **ベクトル解析（外積とスカラー三重積）**：$\mathbb{R}^3$ の3ベクトル $\mathbf{a}, \mathbf{b}, \mathbf{c}$ のスカラー三重積 $\mathbf{a}\cdot(\mathbf{b}\times\mathbf{c})$ は $\det(\mathbf{a}, \mathbf{b}, \mathbf{c})$ に一致し、平行六面体の符号付き体積そのものです（[内積・外積とスカラー三重積](node:va_vector_products)）。
- **次回の線型代数（固有値・対角化）**：第10回では「$(A - \lambda I)\mathbf{v} = \mathbf{0}$ が非自明解 $\mathbf{v} \neq \mathbf{0}$ をもつ条件」を、本章の正則性判定により **$\det(A - \lambda I) = 0$**（特性方程式）と書き換え、行列を対角化する鍵を手に入れます（[固有値・対角化とスペクトル定理（二次形式）](node:eigen_quadratic_form)）。

:::code{lang="python" title="Python（sympy）で行列式・余因子行列・クラメルの公式を確かめる"}
```python
import sympy as sp

A = sp.Matrix([[1, 2, 3], [0, 1, 4], [5, 6, 0]])
print("det(A) =", A.det())          # 1
print("adj(A) =", A.adjugate())     # Matrix([[-24, 18, 5], [20, -15, -4], [-5, 4, 1]])
print("A * adj(A) =", A * A.adjugate())

# 3次元球座標のヤコビアン
r, th, ph = sp.symbols("r theta phi", real=True)
J = sp.Matrix([
    r * sp.sin(th) * sp.cos(ph),
    r * sp.sin(th) * sp.sin(ph),
    r * sp.cos(th),
]).jacobian([r, th, ph])
print("spherical det(J) =", sp.simplify(J.det()))  # r**2*sin(theta)
```
:::

## 9. 演習問題と解答

まず自分で紙に書いて解いてから、「解答を見る」を開いて確認してください。問1〜問3 は講義の確認問題です（[▶ 後編 5:34 から見る](video:linear_algebra_09_2@5:34)）。

:::exercise{id="q1"} 問1（講義の確認問題1：4×4 行列式の行基本変形）
次の $4\times 4$ 行列の行列式を行基本変形で求めよ。

$$A = \begin{pmatrix} 1 & 2 & 0 & 1 \\ 2 & 5 & 1 & 3 \\ 0 & 1 & 3 & 2 \\ 1 & 3 & 2 & 4 \end{pmatrix}$$

:::solution
[▶ 後編 6:12 から見る](video:linear_algebra_09_2@6:12)

他行の定数倍を加える行基本変形（タイプ③）だけを使って上三角化すると、行列式の値は1度も変わりません。

**ステップ1（第1列の下を $0$ にする）**：$R_2 - 2R_1,\ R_4 - R_1$ を行う。
$$\begin{pmatrix} 1 & 2 & 0 & 1 \\ 2 & 5 & 1 & 3 \\ 0 & 1 & 3 & 2 \\ 1 & 3 & 2 & 4 \end{pmatrix} \xrightarrow{R_2 - 2R_1,\ R_4 - R_1} \begin{pmatrix} 1 & 2 & 0 & 1 \\ 0 & 1 & 1 & 1 \\ 0 & 1 & 3 & 2 \\ 0 & 1 & 2 & 3 \end{pmatrix}$$

**ステップ2（第2列の下を $0$ にする）**：$R_3 - R_2,\ R_4 - R_2$ を行う。
$$\xrightarrow{R_3 - R_2,\ R_4 - R_2} \begin{pmatrix} 1 & 2 & 0 & 1 \\ 0 & 1 & 1 & 1 \\ 0 & 0 & 2 & 1 \\ 0 & 0 & 1 & 2 \end{pmatrix}$$

**ステップ3（第3列の下を $0$ にし上三角化する）**：$R_4 - \frac{1}{2}R_3$ を行う。
$$\xrightarrow{R_4 - \frac{1}{2}R_3} \begin{pmatrix} 1 & 2 & 0 & 1 \\ 0 & 1 & 1 & 1 \\ 0 & 0 & 2 & 1 \\ 0 & 0 & 0 & \frac{3}{2} \end{pmatrix}$$

上三角行列の行列式は対角成分の積なので、
$$\det A = 1 \cdot 1 \cdot 2 \cdot \frac{3}{2} = 3$$

**答え**：$\det A = 3$。
:::
:::

:::exercise{id="q2"} 問2（講義の確認問題2：3次のヴァンデルモンド行列式）
次の等式（3次のヴァンデルモンド行列式）を示せ。

$$\det\begin{pmatrix} 1 & a & a^2 \\ 1 & b & b^2 \\ 1 & c & c^2 \end{pmatrix} = (b - a)(c - a)(c - b)$$

:::solution
[▶ 後編 6:55 から見る](video:linear_algebra_09_2@6:55)

第1行を $(1, 0, 0)$ にするため、列基本変形 $C_3 - aC_2$ と $C_2 - aC_1$ を順に施します（他列の定数倍を加える操作なので行列式は不変です）。
- まず $C_3 - aC_2$ により第3列は $(a^2-a^2,\ b^2-ab,\ c^2-ac)^{\mathsf T} = (0,\ b(b-a),\ c(c-a))^{\mathsf T}$ となる。
- 次に $C_2 - aC_1$ により第2列は $(a-a,\ b-a,\ c-a)^{\mathsf T} = (0,\ b-a,\ c-a)^{\mathsf T}$ となる。

よって
$$\det\begin{pmatrix} 1 & a & a^2 \\ 1 & b & b^2 \\ 1 & c & c^2 \end{pmatrix} = \det\begin{pmatrix} 1 & 0 & 0 \\ 1 & b-a & b(b-a) \\ 1 & c-a & c(c-a) \end{pmatrix}$$
第1行に沿って余因子展開すると、$(1,1)$ 成分の $1$ だけが残り、
$$= \det\begin{pmatrix} b-a & b(b-a) \\ c-a & c(c-a) \end{pmatrix}$$
行についての多重線形性により、第1行から $(b-a)$、第2行から $(c-a)$ をくくり出すと
$$= (b-a)(c-a)\det\begin{pmatrix} 1 & b \\ 1 & c \end{pmatrix} = (b-a)(c-a)(c-b)$$
を得る。∎
:::
:::

:::exercise{id="q3"} 問3（講義の確認問題3：スカラー倍の行列式）
$n\times n$ 行列 $A$ と定数 $c \in K$ について、$\det(cA) = c^n \det A$ を示せ。

:::solution
[▶ 後編 7:33 から見る](video:linear_algebra_09_2@7:33)

$A = \begin{pmatrix} \mathbf{a}_1 & \mathbf{a}_2 & \cdots & \mathbf{a}_n \end{pmatrix}$ と列ベクトルで表すと、スカラー倍 $cA$ はすべての列が $c$ 倍された行列 $cA = \begin{pmatrix} c\mathbf{a}_1 & c\mathbf{a}_2 & \cdots & c\mathbf{a}_n \end{pmatrix}$ である。

多重線形性 (D1) により、各列にかかっている定数 $c$ を第1列から第 $n$ 列まで1列ずつ外へくくり出すと、列は全部で $n$ 本あるので $c$ が $n$ 回掛かる。
$$\det(cA) = \det(c\mathbf{a}_1, c\mathbf{a}_2, \dots, c\mathbf{a}_n) = c\,\det(\mathbf{a}_1, c\mathbf{a}_2, \dots, c\mathbf{a}_n) = \cdots = c^n \det(\mathbf{a}_1, \mathbf{a}_2, \dots, \mathbf{a}_n) = c^n \det A$$
幾何学的にも、$n$ 次元空間で図形の辺の長さをすべて $c$ 倍すると体積が $c^n$ 倍になることと一致する。∎
:::
:::

:::exercise{id="q4"} 問4（0 の多い 4×4 行列式の余因子展開）
次の $4\times 4$ 行列 $B$ の行列式を、$0$ の多い列に沿った余因子展開を用いて求めよ。

$$B = \begin{pmatrix} 2 & 0 & -1 & 3 \\ 0 & 3 & 0 & 1 \\ 1 & 0 & 2 & -1 \\ 0 & -2 & 0 & 4 \end{pmatrix}$$

:::solution
第2列には $0$ が2つあるため、第2列に沿って余因子展開します。$0$ でない成分は $(2,2)$ 成分の $3$ と $(4,2)$ 成分の $-2$ だけです。
$$\det B = 3\cdot(-1)^{2+2}\det\begin{pmatrix} 2 & -1 & 3 \\ 1 & 2 & -1 \\ 0 & 0 & 4 \end{pmatrix} + (-2)\cdot(-1)^{4+2}\det\begin{pmatrix} 2 & -1 & 3 \\ 0 & 0 & 1 \\ 1 & 2 & -1 \end{pmatrix}$$

それぞれの $3\times 3$ 行列式を、$0$ が2つ並ぶ行で余因子展開します。
- 1つ目（第3行で展開）：
  $$\det\begin{pmatrix} 2 & -1 & 3 \\ 1 & 2 & -1 \\ 0 & 0 & 4 \end{pmatrix} = 4\cdot(-1)^{3+3}\det\begin{pmatrix} 2 & -1 \\ 1 & 2 \end{pmatrix} = 4\cdot(4 + 1) = 20$$
- 2つ目（第2行で展開）：
  $$\det\begin{pmatrix} 2 & -1 & 3 \\ 0 & 0 & 1 \\ 1 & 2 & -1 \end{pmatrix} = 1\cdot(-1)^{2+3}\det\begin{pmatrix} 2 & -1 \\ 1 & 2 \end{pmatrix} = (-1)\cdot(4 + 1) = -5$$

よって
$$\det B = 3\cdot 20 + (-2)\cdot(-5) = 60 + 10 = 70$$

**答え**：$\det B = 70$。
:::
:::

:::exercise{id="q5"} 問5（余因子行列・逆行列・クラメルの公式）
行列 $C = \begin{pmatrix} 2 & 1 & 0 \\ 0 & 3 & 1 \\ 1 & 0 & 2 \end{pmatrix}$ について、次の (1)〜(3) に答えよ。

(1) $\det C$ を求めよ。
(2) 余因子行列 $\operatorname{adj} C$ と逆行列 $C^{-1}$ を求めよ。
(3) 連立一次方程式 $C\mathbf{x} = \begin{pmatrix} 3 \\ -2 \\ 4 \end{pmatrix}$ の解をクラメルの公式で求めよ。

:::solution
**(1) $\det C$ の計算**：第1行で余因子展開する。
$$\det C = 2\cdot\det\begin{pmatrix} 3 & 1 \\ 0 & 2 \end{pmatrix} - 1\cdot\det\begin{pmatrix} 0 & 1 \\ 1 & 2 \end{pmatrix} + 0 = 2\cdot 6 - 1\cdot(-1) = 13$$

**(2) $\operatorname{adj} C$ と $C^{-1}$ の計算**：9個の余因子 $\Delta_{ij} = (-1)^{i+j} M_{ij}$ は次の通り。
- $\Delta_{11} = +(6-0) = 6$、$\Delta_{12} = -(0-1) = 1$、$\Delta_{13} = +(0-3) = -3$
- $\Delta_{21} = -(2-0) = -2$、$\Delta_{22} = +(4-0) = 4$、$\Delta_{23} = -(0-1) = 1$
- $\Delta_{31} = +(1-0) = 1$、$\Delta_{32} = -(2-0) = -2$、$\Delta_{33} = +(6-0) = 6$

転置して並べると、
$$\operatorname{adj} C = \begin{pmatrix} 6 & -2 & 1 \\ 1 & 4 & -2 \\ -3 & 1 & 6 \end{pmatrix}, \qquad C^{-1} = \frac{1}{13}\begin{pmatrix} 6 & -2 & 1 \\ 1 & 4 & -2 \\ -3 & 1 & 6 \end{pmatrix}$$
（検算：$C\cdot\operatorname{adj} C = \begin{pmatrix} 13 & 0 & 0 \\ 0 & 13 & 0 \\ 0 & 0 & 13 \end{pmatrix} = 13\,I_3$。）

**(3) クラメルの公式**：右辺 $\mathbf{b} = (3, -2, 4)^{\mathsf T}$ を各列に置き換えた行列式を計算する。
$$\det C_1 = \det\begin{pmatrix} 3 & 1 & 0 \\ -2 & 3 & 1 \\ 4 & 0 & 2 \end{pmatrix} = 3(6-0) - 1(-4-4) = 18 + 8 = 26$$
$$\det C_2 = \det\begin{pmatrix} 2 & 3 & 0 \\ 0 & -2 & 1 \\ 1 & 4 & 2 \end{pmatrix} = 2(-4-4) - 3(0-1) = -16 + 3 = -13$$
$$\det C_3 = \det\begin{pmatrix} 2 & 1 & 3 \\ 0 & 3 & -2 \\ 1 & 0 & 4 \end{pmatrix} = 2(12-0) - 1(0+2) + 3(0-3) = 24 - 2 - 9 = 13$$
よって
$$x_1 = \frac{26}{13} = 2, \qquad x_2 = \frac{-13}{13} = -1, \qquad x_3 = \frac{13}{13} = 1$$

**答え**：(1) $13$、(2) $\operatorname{adj} C = \begin{pmatrix} 6 & -2 & 1 \\ 1 & 4 & -2 \\ -3 & 1 & 6 \end{pmatrix}$、$C^{-1} = \frac{1}{13}\operatorname{adj} C$、(3) $\mathbf{x} = \begin{pmatrix} 2 \\ -1 \\ 1 \end{pmatrix}$。
:::
:::

:::exercise{id="q6"} 問6（証明：直交行列と奇数次の交代行列）
次の (1)・(2) を、転置不変性・積公式・問3 の結果を用いて証明せよ。

(1) 実 $n\times n$ 行列 $Q$ が $Q^{\mathsf T} Q = I$（直交行列）を満たすならば、$\det Q = 1$ または $\det Q = -1$ である。
(2) $n$ が奇数のとき、$A^{\mathsf T} = -A$（交代行列／歪対称行列）を満たす実（または複素）$n\times n$ 行列 $A$ は必ず $\det A = 0$（よって正則でない）である。

:::solution
**(1) 直交行列の行列式**：
$Q^{\mathsf T}Q = I$ の両辺の行列式をとり、積公式・転置不変性 $\det(Q^{\mathsf T}) = \det Q$・(D3) $\det I = 1$ を適用すると
$$1 = \det I = \det(Q^{\mathsf T}Q) = (\det Q^{\mathsf T})(\det Q) = (\det Q)^2$$
したがって $\det Q = \pm 1$ である（回転は $+1$、鏡映を含む変換は $-1$ に対応し、体積の絶対値 $|\det Q| = 1$ を保つ）。

**(2) 奇数次の交代行列の行列式**：
$A^{\mathsf T} = -A = (-1)A$ の両辺の行列式をとる。左辺は転置不変性より $\det(A^{\mathsf T}) = \det A$、右辺は問3（$\det(cA) = c^n \det A$）より $\det((-1)A) = (-1)^n \det A$ である。
$$\det A = (-1)^n \det A$$
$n$ が奇数なので $(-1)^n = -1$ であり、$\det A = -\det A$ すなわち $2\det A = 0$。よって $\det A = 0$ となり、正則性の判定から $A$ は正則でない。

（注意：$n$ が偶数のときは反例がある。たとえば $n = 2$ の $A = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}$ は $A^{\mathsf T} = -A$ だが $\det A = 1 \neq 0$ で正則である。）∎
:::
:::

:::exercise{id="q7"} 問7（概念とブロック上三角行列）
(1) $\det(A + B) \neq \det A + \det B$ となる $2\times 2$ 行列 $A, B$ の例を挙げ、これが「行列式の多重線形性 (D1)」と矛盾しない理由を説明せよ。
(2) 次の $4\times 4$ ブロック上三角行列 $M = \begin{pmatrix} P & Q \\ O & R \end{pmatrix}$（ただし $P = \begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix},\ Q = \begin{pmatrix} 5 & 6 \\ 7 & 8 \end{pmatrix},\ R = \begin{pmatrix} 2 & 1 \\ 1 & 3 \end{pmatrix}$）について、行基本変形で上三角化して $\det M$ を求め、$(\det P)(\det R)$ と一致することを確かめよ。

:::solution
**(1) 反例と理由**：
たとえば $A = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix},\ B = \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$ とおくと、$\det A = 0,\ \det B = 0$ だが $A + B = I_2$ なので $\det(A + B) = 1 \neq 0 + 0$（講義の $A = B = I_2$ で $\det(2I_2) = 4 \neq 2$ でもよい）。
多重線形性 (D1) は「**1つの列だけを足し合わせ、残りの列は固定したとき**」に和が分解できるという性質であり、すべての列を同時に足し合わせる $A + B$ には適用できないため、矛盾しない。実際、$2\times 2$ で列表示すれば
$$\det(\mathbf{a}_1+\mathbf{b}_1,\, \mathbf{a}_2+\mathbf{b}_2) = \det(\mathbf{a}_1,\mathbf{a}_2) + \det(\mathbf{a}_1,\mathbf{b}_2) + \det(\mathbf{b}_1,\mathbf{a}_2) + \det(\mathbf{b}_1,\mathbf{b}_2)$$
のように交差項 $\det(\mathbf{a}_1,\mathbf{b}_2) + \det(\mathbf{b}_1,\mathbf{a}_2)$ が余分に現れる。

**(2) ブロック上三角行列の計算**：
$$M = \begin{pmatrix} 1 & 2 & 5 & 6 \\ 3 & 4 & 7 & 8 \\ 0 & 0 & 2 & 1 \\ 0 & 0 & 1 & 3 \end{pmatrix}$$
上の2行だけ（ブロック $P$ 側）で $R_2 - 3R_1$、下の2行だけ（ブロック $R$ 側）で $R_4 - \frac{1}{2}R_3$ を行うと、左下ブロック $O$ を壊さずに独立して上三角化できる。
$$M \xrightarrow{R_2 - 3R_1} \begin{pmatrix} 1 & 2 & 5 & 6 \\ 0 & -2 & -8 & -10 \\ 0 & 0 & 2 & 1 \\ 0 & 0 & 1 & 3 \end{pmatrix} \xrightarrow{R_4 - \frac{1}{2}R_3} \begin{pmatrix} 1 & 2 & 5 & 6 \\ 0 & -2 & -8 & -10 \\ 0 & 0 & 2 & 1 \\ 0 & 0 & 0 & \frac{5}{2} \end{pmatrix}$$
いずれもタイプ③の行基本変形なので $\det M$ は不変であり、対角成分の積より
$$\det M = 1 \cdot (-2) \cdot 2 \cdot \frac{5}{2} = -10$$
一方、$\det P = 1\cdot 4 - 2\cdot 3 = -2$、$\det R = 2\cdot 3 - 1\cdot 1 = 5$ より $(\det P)(\det R) = (-2)\cdot 5 = -10 = \det M$。一般にブロック上三角行列では、上段ブロックと下段ブロックの行基本変形が互いに干渉しないため、$\det\begin{pmatrix} P & Q \\ O & R \end{pmatrix} = (\det P)(\det R)$ が成り立つ。

**答え**：(2) $\det M = (\det P)(\det R) = -10$。
:::
:::

## 10. 関連する知識ノード

- 線型代数の教材：前回 [第08回 表現行列と基底変換](text:la_08_change_of_basis)／次回 [第10回 固有値・固有ベクトルと対角化](text:la_10_eigen_diagonalization)。
- 前提：[ベクトル・線形結合と連立一次方程式](node:la_vectors_linear_systems) — 掃き出し法と行基本変形の基礎。
- 前提：[行列と線形写像・逆行列](node:linear_algebra_matrix) — 基本行列・正則性の同値条件・主例 $A$ の逆行列。
- 前提：[ベクトル空間・基底・次元](node:vector_space_basis) — 標準基底展開と一次従属性。
- 前提：[核・像と次元定理](node:kernel_image_rank) — 階数と正則性の関係。
- 前提：[表現行列と基底変換](node:change_of_basis) — 本章で相似不変量 $\det(P^{-1}AP) = \det A$ を回収しました。
- 関連：[変数変換とヤコビアン](node:change_of_variables)（教材：[変数変換とヤコビアン](text:calc_11_change_of_variables)）— 重積分における面積・体積拡大率 $|\det J|$。
- 関連：[内積・外積とスカラー三重積](node:va_vector_products) — $\mathbb{R}^3$ のスカラー三重積は $3\times 3$ 行列式そのもの。
- 関連：[内積空間と直交化・最小二乗法](node:inner_product_orthogonal) — 直交行列 $Q^{\mathsf T}Q = I$ の行列式は $\pm 1$（問6）。
- 次の回：[固有値・対角化とスペクトル定理（二次形式）](node:eigen_quadratic_form) — 次回第10回で特性方程式 $\det(A - \lambda I) = 0$ を解いて固有値を求めます。

:::note 第09回のまとめ
[▶ 後編 8:03 から見る](video:linear_algebra_09_2@8:03)

- **特徴づけと公式**：列についての3性質 (D1) 多重線形性・(D2) 交代性・(D3) $\det I = 1$ から、置換と符号 $\operatorname{sgn}\sigma$ による**ライプニッツの公式**が一意かつ存在する。
- **基本変形と対称性**：転置不変性 $\det A^{\mathsf T} = \det A$ により行と列は対称。基本変形で上三角化すれば、どんなサイズでも対角成分の積として効率よく計算できる（サラスの方法は $3\times 3$ 限定）。
- **構造定理**：特徴づけの一意性から積公式 $\det(AB) = \det A \cdot \det B$ が導かれ、正則性の判定（$A$ 正則 $\iff \det A \neq 0$）、$\det(A^{-1}) = 1/\det A$、相似不変性 $\det(P^{-1}AP) = \det A$ がすべて従う。
- **展開と明示公式**：余因子展開・余因子行列 $\operatorname{adj} A$（添字の転置に注意）から $A\cdot\operatorname{adj} A = (\det A)I$、$A^{-1} = \frac{1}{\det A}\operatorname{adj} A$、クラメルの公式 $x_j = \det A_j / \det A$ が得られる。
:::
