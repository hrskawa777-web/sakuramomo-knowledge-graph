第3回では $\mathbb{R}^n$ から $\mathbb{R}^m$ への線形写像を、標準基底 $e_1, \dots, e_n$ の行き先を列に並べて行列で表しました。しかし、線型代数の真の力は「多項式空間などの抽象的なベクトル空間」や「標準基底とは別の座標軸」を自由に扱えるところにあります。基底を1つ固定すればどんな有限次元ベクトル空間も数ベクトル空間 $K^n$ と同一視でき、微分のような操作さえ行列の掛け算に翻訳できます。さらに、写像そのものは変えずに座標軸（基底）だけを上手に取り替えると、複雑に見える行列が驚くほど単純な形に姿を変えます。

このテキストは講義動画（線型代数 第08回「表現行列と基底変換」）の内容を、動画を見なくても独立して読めるように再構成したものです。各節や例題・証明の「▶」から、動画の対応する場面へ直接移動できます。

## 1. 学習目的

この章を終えたとき、次のことができるようになるのが目標です。[▶ 動画 0:15 から見る](video:linear_algebra_08_1@0:15)

1. 基底 $E = (v_1, \dots, v_n)$ に対する**座標写像** $v \mapsto [v]_E$ を定義し、これが同型写像（線形な全単射）$V \cong K^n$ であることを証明できる。
2. 一般の有限次元ベクトル空間の間の線形写像 $f: V \to W$ について、基底 $E, F$ に関する**表現行列** $A$ を定義し、基本定理 $[f(v)]_F = A[v]_E$ および合成写像の表現行列 $BA$ を導ける。
3. 多項式空間 $P_2$ の微分作用素 $D = \frac{d}{dx}$ などの抽象的な線形写像を表現行列で表し、行列計算で像を求められる。
4. 旧基底 $E$ から新基底 $E'$ への**基底変換行列** $P$ を正しく構成し、座標の変換公式 $[v]_E = P[v]_{E'}$ と $P$ の正則性を証明できる。
5. 表現行列の基底変換公式 $B = P^{-1}AP$ を導き、具体的な行列の基底変換を計算できる。
6. 行列の**相似**と**相似不変量**（階数 $\operatorname{rank} A$・トレース $\operatorname{tr} A$）を定義し、不変性を証明できる。

:::note 講義動画との対応
- 導入と到達目標・座標写像と同型：[▶ 動画 0:00 から見る](video:linear_algebra_08_1@0:00)
- 表現行列の定義・可換図式・主例 (a)（微分）：[▶ 動画 1:24 から見る](video:linear_algebra_08_1@1:24)
- 基底変換行列 $P$・公式 $B = P^{-1}AP$・主例 (b)：[▶ 動画 3:22 から見る](video:linear_algebra_08_1@3:22)
- 相似と相似不変量（階数・トレース）：[▶ 動画 6:08 から見る](video:linear_algebra_08_1@6:08)
- 確認問題と解答・まとめ：[▶ 動画 7:09 から見る](video:linear_algebra_08_1@7:09)
:::

## 2. 前提知識

この章では次の内容を使います。曖昧な点があれば、リンク先の知識ノードを先に確認してください。

- **行列と線形写像・逆行列**（[行列と線形写像・逆行列](node:linear_algebra_matrix)、第3回・第4回）：
  - 標準基底による表現行列（第 $j$ 列が $f(e_j)$）と、合成写像 $g \circ f$ が行列の積 $BA$ に対応すること。
  - $n \times n$ 正方行列の正則性と逆行列の一意性（片側逆行列 $PQ = I_n$ が存在すれば $QP = I_n$ も成り立ち $P$ は正則）。
  - $2 \times 2$ 行列の逆行列公式（$ad - bc \neq 0$ のとき）：
    $$\begin{pmatrix} a & b \\ c & d \end{pmatrix}^{-1} = \frac{1}{ad - bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$$
  - 拡大行列 $(P \mid I_n)$ を行基本変形で $(I_n \mid P^{-1})$ にする掃き出し法（[ベクトル・線形結合と連立一次方程式](node:la_vectors_linear_systems)、第2回・第4回）。
- **ベクトル空間・基底・次元**（[ベクトル空間・基底・次元](node:vector_space_basis)、第5回・第6回）：
  - 体 $K$（主に $\mathbb{R}$ や $\mathbb{C}$）上のベクトル空間の公理、多項式空間 $P_2 = \{a_0 + a_1 x + a_2 x^2 \mid a_0, a_1, a_2 \in K\}$。
  - **基底と座標の一意性**：$E = (v_1, \dots, v_n)$ が $V$ の基底ならば、任意の $v \in V$ は $v = x_1 v_1 + \cdots + x_n v_n$ とただ1通りに表せる。
- **核・像と次元定理・階数**（[核・像と次元定理](node:kernel_image_rank)、第7回）：
  - 次元定理 $\dim V = \dim \operatorname{Ker} f + \dim \operatorname{Im} f$。
  - 行列の積の階数不等式（第7回確認問題 3）：$\operatorname{rank}(XY) \leq \min(\operatorname{rank} X, \operatorname{rank} Y)$。

## 3. 具体例：座標軸を取り替えると変換が一変する

定義に入る前に、「なぜ標準基底以外の基底を考えるのか」「多項式のような対象をどう行列にするのか」を2つの具体例で見ておきましょう。

### 3.1 斜めに伸びる変換を「斜めの軸」から眺める

$\mathbb{R}^2$ 上の線形変換 $f$ を、標準基底 $E = (e_1, e_2)$ で次の行列によって定めます。

$$A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}, \qquad f\begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} 2x + y \\ x + 2y \end{pmatrix}$$

標準基底のベクトルは $Ae_1 = \begin{pmatrix} 2 \\ 1 \end{pmatrix}$、$Ae_2 = \begin{pmatrix} 1 \\ 2 \end{pmatrix}$ と斜めに移り、単位正方形はひし形に引き伸ばされます。ところが、45度傾いた2本のベクトル

$$v_1' = \begin{pmatrix} 1 \\ 1 \end{pmatrix}, \qquad v_2' = \begin{pmatrix} 1 \\ -1 \end{pmatrix}$$

に $A$ を掛けてみると、驚くほど単純な結果が出ます。

$$A v_1' = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}\begin{pmatrix} 1 \\ 1 \end{pmatrix} = \begin{pmatrix} 3 \\ 3 \end{pmatrix} = 3 v_1', \qquad A v_2' = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}\begin{pmatrix} 1 \\ -1 \end{pmatrix} = \begin{pmatrix} 1 \\ -1 \end{pmatrix} = 1 v_2'$$

つまり $f$ の正体は「$v_1'$ 方向に $3$ 倍、$v_2'$ 方向に $1$ 倍（そのまま）」という単純な伸縮でした。実際、たとえば $v = \begin{pmatrix} 4 \\ 2 \end{pmatrix}$ は $v = 3v_1' + 1v_2'$ と書けるので、

$$f(v) = 3 f(v_1') + 1 f(v_2') = 9 v_1' + 1 v_2' = \begin{pmatrix} 10 \\ 8 \end{pmatrix}$$

となり、直接計算 $A\begin{pmatrix} 4 \\ 2 \end{pmatrix} = \begin{pmatrix} 10 \\ 8 \end{pmatrix}$ と一致します。さらに $f$ を10回繰り返した $A^{10}v$ でも、新しい軸なら係数を $3^{10}$ 倍と $1^{10}$ 倍するだけで直ちに求まります。

### 3.2 多項式の微分も行列の掛け算になる

2次以下の多項式空間 $P_2$ では、要素は $p(x) = 3 + 2x + 5x^2$ のような関数であり、見た目は数ベクトルではありません。しかし、基底 $(1, x, x^2)$ の係数を縦に並べて $(3, 2, 5)^{\mathsf T}$ と見なせば、微分 $p'(x) = 2 + 10x$ は $(2, 10, 0)^{\mathsf T}$ に対応し、

$$\begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 2 \\ 0 & 0 & 0 \end{pmatrix}\begin{pmatrix} 3 \\ 2 \\ 5 \end{pmatrix} = \begin{pmatrix} 2 \\ 10 \\ 0 \end{pmatrix}$$

という行列の積だけで計算できてしまいます。

ここから自然に2つの問いが生まれます。

1. 一般の有限次元ベクトル空間の間の線形写像を、選んだ基底を使ってどのように行列で表すか。
2. 同じ線形変換を別の基底で見たとき、2つの表現行列 $A$ と $B$ はどのような公式で結ばれるか。

これらを精密に定式化するのが、第4節以降のテーマです。

## 4. 定義・基本概念

以下、体 $K$（たとえば $\mathbb{R}$ や $\mathbb{C}$）上の有限次元ベクトル空間 $V, W, U$ を考えます。本テキストでは**列ベクトル規約**に従い、転置を $(\cdot)^{\mathsf T}$ で書きます。

### 4.1 座標写像と座標ベクトル

[▶ 動画 0:42 から見る](video:linear_algebra_08_1@0:42)

:::definition 座標ベクトルと座標写像
$n$ 次元ベクトル空間 $V$ の**順序つき基底** $E = (v_1, \dots, v_n)$ を固定する。任意の $v \in V$ に対し、

$$v = x_1 v_1 + x_2 v_2 + \cdots + x_n v_n \qquad (x_1, \dots, x_n \in K)$$

を満たすスカラーの組 $(x_1, \dots, x_n)$ は基底の性質からただ1通りに定まる。この係数を縦に並べた列ベクトル

$$[v]_E := \begin{pmatrix} x_1 \\ x_2 \\ \vdots \\ x_n \end{pmatrix} \in K^n$$

を $v$ の **$E$ 座標**（または $E$ に関する座標ベクトル）という。また、各 $v \in V$ に $[v]_E \in K^n$ を対応させる写像

$$\Phi_E : V \to K^n, \qquad \Phi_E(v) = [v]_E$$

を基底 $E$ に関する**座標写像**という。
:::

基底は集合 $\{v_1, \dots, v_n\}$ ではなく**順序つき組** $(v_1, \dots, v_n)$ として扱います。$v_1$ と $v_2$ の順番を入れ替えると座標の第1成分と第2成分も入れ替わるためです。

:::example 座標ベクトルの計算例
1. $V = \mathbb{R}^2$、新基底 $E' = (v_1', v_2') = \left(\begin{pmatrix} 1 \\ 1 \end{pmatrix}, \begin{pmatrix} 1 \\ -1 \end{pmatrix}\right)$ で $v = \begin{pmatrix} 4 \\ 2 \end{pmatrix}$ の $E'$ 座標を求めるには、$y_1 \begin{pmatrix} 1 \\ 1 \end{pmatrix} + y_2 \begin{pmatrix} 1 \\ -1 \end{pmatrix} = \begin{pmatrix} 4 \\ 2 \end{pmatrix}$ を解きます。拡大係数行列を掃き出すと
   $$\left(\begin{array}{cc|c} 1 & 1 & 4 \\ 1 & -1 & 2 \end{array}\right) \xrightarrow{R_2 - R_1} \left(\begin{array}{cc|c} 1 & 1 & 4 \\ 0 & -2 & -2 \end{array}\right) \xrightarrow{-\frac12 R_2} \left(\begin{array}{cc|c} 1 & 1 & 4 \\ 0 & 1 & 1 \end{array}\right) \xrightarrow{R_1 - R_2} \left(\begin{array}{cc|c} 1 & 0 & 3 \\ 0 & 1 & 1 \end{array}\right)$$
   より $[v]_{E'} = \begin{pmatrix} 3 \\ 1 \end{pmatrix}$ です。
2. $V = P_2$、基底 $E = (1, x, x^2)$ で $p(x) = 3 + 2x + 5x^2$ の $E$ 座標は $[p]_E = \begin{pmatrix} 3 \\ 2 \\ 5 \end{pmatrix}$ です。もし基底を降べき順 $(x^2, x, 1)$ に変えれば座標は $\begin{pmatrix} 5 \\ 2 \\ 3 \end{pmatrix}$ に変わります。
:::

### 4.2 一般の基底に関する表現行列

[▶ 動画 1:24 から見る](video:linear_algebra_08_1@1:24)

:::definition 表現行列
$f : V \to W$ を線形写像とし、$V$ の基底を $E = (v_1, \dots, v_n)$、$W$ の基底を $F = (w_1, \dots, w_m)$ とする。各基底ベクトル $v_j$ の像 $f(v_j) \in W$ の $F$ 座標 $[f(v_j)]_F \in K^m$ を第 $j$ 列に並べた $m \times n$ 行列

$$A = \bigl[\, [f(v_1)]_F \;\; [f(v_2)]_F \;\; \cdots \;\; [f(v_n)]_F \,\bigr] \in M_{m,n}(K)$$

を、基底 $E, F$ に関する $f$ の**表現行列**という。特に $V = W$ かつ $E = F$ のとき、単に「基底 $E$ に関する $f$ の表現行列」と呼ぶ。
:::

成分で書き下せば、$A = (a_{ij})$ は

$$f(v_j) = \sum_{i=1}^{m} a_{ij} w_i \qquad (j = 1, \dots, n)$$

によって定まります。**「基底の像の座標を列に並べる」**という規約は、第3回の標準基底の場合（$V = K^n, W = K^m$ で $E, F$ が標準基底のとき第 $j$ 列が $f(e_j)$）の直接の一般化です。

:::example 主例 (a)：微分 $D = \frac{d}{dx} : P_2 \to P_2$ の表現行列
[▶ 動画 2:30 から見る](video:linear_algebra_08_1@2:30)

2次以下の多項式空間 $P_2$ に基底 $E = (1, x, x^2)$ をとり、微分作用素 $D = \frac{d}{dx} : P_2 \to P_2$ の表現行列 $A$ を求めます。各基底ベクトルの像と $E$ 座標は次のとおりです。

- $D(1) = 0 = 0\cdot 1 + 0\cdot x + 0\cdot x^2 \implies [D(1)]_E = \begin{pmatrix} 0 \\ 0 \\ 0 \end{pmatrix}$
- $D(x) = 1 = 1\cdot 1 + 0\cdot x + 0\cdot x^2 \implies [D(x)]_E = \begin{pmatrix} 1 \\ 0 \\ 0 \end{pmatrix}$
- $D(x^2) = 2x = 0\cdot 1 + 2\cdot x + 0\cdot x^2 \implies [D(x^2)]_E = \begin{pmatrix} 0 \\ 2 \\ 0 \end{pmatrix}$

これらを第1列・第2列・第3列に並べて

$$A = \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 2 \\ 0 & 0 & 0 \end{pmatrix}$$

が得られます。

**検算**（[▶ 動画 3:00 から見る](video:linear_algebra_08_1@3:00)）：$p(x) = 3 + 2x + 5x^2$ の座標 $[p]_E = \begin{pmatrix} 3 \\ 2 \\ 5 \end{pmatrix}$ に $A$ を掛けると

$$A[p]_E = \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 2 \\ 0 & 0 & 0 \end{pmatrix}\begin{pmatrix} 3 \\ 2 \\ 5 \end{pmatrix} = \begin{pmatrix} 2 \\ 10 \\ 0 \end{pmatrix}$$

となり、多項式に戻した $2 + 10x$ は導関数 $p'(x)$ と一致します。さらに $A^2 = \begin{pmatrix} 0 & 0 & 2 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}$ は2階微分 $D^2$ を表し、$A^3 = O$ は「2次多項式を3回微分すると必ず $0$ になる」ことに対応しています。
:::

### 4.3 基底変換行列

[▶ 動画 3:22 から見る](video:linear_algebra_08_1@3:22)

同じベクトル空間 $V$ に2つの基底、**旧基底** $E = (v_1, \dots, v_n)$ と**新基底** $E' = (v_1', \dots, v_n')$ が与えられているとします。

:::definition 基底変換行列
各新基底ベクトル $v_j'$ の旧基底 $E$ に関する座標 $[v_j']_E \in K^n$ を第 $j$ 列に並べた $n \times n$ 行列

$$P = \bigl[\, [v_1']_E \;\; [v_2']_E \;\; \cdots \;\; [v_n']_E \,\bigr] \in M_n(K)$$

を、基底 $E$ から基底 $E'$ への**基底変換行列**（または遷移行列）という。
:::

成分で書けば $P = (p_{ij})$ は $v_j' = \sum_{i=1}^n p_{ij} v_i$（$j = 1, \dots, n$）を満たします。表現行列の言葉で見ると、$P$ は恒等写像 $\operatorname{id}_V : V \to V$ の「定義域に $E'$、終域に $E$ をとった表現行列」にほかなりません。

:::warning 向きを取り違えないための注意
[▶ 動画 3:57 から見る](video:linear_algebra_08_1@3:57)

基底変換行列 $P$ は「$E$ から $E'$ への基底変換行列」と呼ばれますが、座標ベクトルに掛ける向きは**逆**になります。

$$[v]_E = P [v]_{E'} \quad (\text{旧座標} = P \times \text{新座標}), \qquad [v]_{E'} = P^{-1}[v]_E \quad (\text{新座標} = P^{-1} \times \text{旧座標})$$

「基底を $E \to E'$ に変えるとき、座標は $P^{-1}$ で変わる（反変）」のがつまずきやすいポイントです。向きを取り違えると変換公式が $PAP^{-1}$ にひっくり返ってしまいます。迷ったら新基底ベクトル自身 $v_j'$ を代入して検算しましょう：$[v_j']_{E'} = e_j$ なので $P e_j = (P \text{ の第 } j \text{ 列}) = [v_j']_E$ となり、**「$P$ の列＝新基底の旧座標、だから旧座標 $= P \times$ 新座標」**がいつでも確認できます。
:::

### 4.4 行列の相似とトレース

[▶ 動画 6:08 から見る](video:linear_algebra_08_1@6:08)

:::definition 行列の相似
2つの $n \times n$ 行列 $A, B \in M_n(K)$ に対し、ある正則行列 $P \in M_n(K)$ が存在して

$$B = P^{-1}AP$$

が成り立つとき、$A$ と $B$ は**相似**であるといい、$A \sim B$ と書くことがある。
:::

相似な2つの行列は「同じ線形変換 $f : V \to V$ を、2つの異なる基底 $E, E'$ から眺めた表現行列」という意味をもちます。また、相似は反射律・対称律・推移律を満たす同値関係です（演習の問6で証明します）。

:::definition トレース（対角和）
$n \times n$ 行列 $A = (a_{ij})$ の対角成分の総和

$$\operatorname{tr} A := a_{11} + a_{22} + \cdots + a_{nn} = \sum_{i=1}^{n} a_{ii}$$

を $A$ の**トレース**（または跡・対角和）という。
:::

## 5. 定理・公式

### 5.1 座標写像の同型定理

[▶ 動画 0:59 から見る](video:linear_algebra_08_1@0:59)

:::theorem 座標写像による同型
$n$ 次元ベクトル空間 $V$ の基底 $E = (v_1, \dots, v_n)$ に関する座標写像 $\Phi_E : V \to K^n,\; v \mapsto [v]_E$ は線形な全単射（**同型写像**）である。すなわち、任意の $u, v \in V$ と $c \in K$ に対して

$$[u + v]_E = [u]_E + [v]_E, \qquad [cu]_E = c[u]_E$$

が成り立ち、$V \cong K^n$ である。
:::

この定理は「**有限次元のベクトル空間 $V$ は、基底を1つ固定すれば数ベクトル空間 $K^n$ と完全に同じ代数構造をもつ**」ことを保証します。$P_2$ のような多項式空間でも、基底を決めれば列ベクトル $\mathbb{R}^3$ と1対1に対応し、和もスカラー倍も保たれます。

### 5.2 表現行列の基本定理と合成の公式

:::theorem 表現行列の基本定理
線形写像 $f : V \to W$ の、$V$ の基底 $E$ と $W$ の基底 $F$ に関する表現行列を $A$ とするとき、任意の $v \in V$ に対して

$$[f(v)]_F = A [v]_E$$

が成り立つ。逆に、任意の $v \in V$ について $[f(v)]_F = A'[v]_E$ を満たす行列 $A'$ は表現行列 $A$ に限る。
:::

この等式は「$V$ から $W$ へ $f$ で移してから $F$ 座標をとる道」と「先に $E$ 座標をとってから行列 $A$ を掛ける道」が同じ結果になること（**可換図式**、第7節の図1左）を表しています。[▶ 動画 2:09 から見る](video:linear_algebra_08_1@2:09)

:::theorem 合成写像の表現行列
ベクトル空間 $V, W, U$ にそれぞれ基底 $E, F, G$ を固定する。線形写像 $f : V \to W$ の基底 $E, F$ に関する表現行列を $A$、線形写像 $g : W \to U$ の基底 $F, G$ に関する表現行列を $B$ とすると、合成写像 $g \circ f : V \to U$ の基底 $E, G$ に関する表現行列は行列の積 $BA$ である。
:::

特に $V = W = U$、$E = F = G$ の場合、線形変換 $f : V \to V$ の $k$ 回合成 $f^k = f \circ \cdots \circ f$ の表現行列は $A^k$ になります。

### 5.3 基底変換の公式

:::theorem 座標の変換と $P$ の正則性
$n$ 次元ベクトル空間 $V$ の旧基底 $E$ から新基底 $E'$ への基底変換行列を $P$ とすると、次が成り立つ。

1. 任意の $v \in V$ に対して $[v]_E = P [v]_{E'}$。
2. $P$ は**正則**であり、$P^{-1}$ は新基底 $E'$ から旧基底 $E$ への基底変換行列である。したがって任意の $v \in V$ に対して $[v]_{E'} = P^{-1}[v]_E$。
:::

:::theorem 表現行列の基底変換公式
線形変換 $f : V \to V$ の旧基底 $E$ に関する表現行列を $A$、新基底 $E'$ に関する表現行列を $B$ とし、$E$ から $E'$ への基底変換行列を $P$ とするとき、

$$PB = AP \quad \Longleftrightarrow \quad B = P^{-1}AP$$

が成り立つ。
:::

この式は、右から左へ手順を追って読むと直観的に覚えられます。新座標 $[v]_{E'}$ を受け取ったら、① $P$ で旧座標 $[v]_E$ に戻し、② $A$ で旧座標のまま写像 $f$ を施して $[f(v)]_E$ を得て、③ $P^{-1}$ で新座標 $[f(v)]_{E'}$ に変換する——その結果が $B = P^{-1}AP$ です（第7節の図1右）。

> 補足（異なる空間 $f : V \to W$ の場合）：$V$ の基底を $E \to E'$（基底変換行列 $P$）、$W$ の基底を $F \to F'$（基底変換行列 $Q$）と取り替えると、表現行列は $B = Q^{-1}AP$ に変換されます。$V = W$ かつ $E = F, E' = F'$ のときは $Q = P$ となり、上の公式 $B = P^{-1}AP$ に一致します。

:::example 主例 (b)：$\mathbb{R}^2$ での基底変換（対角化の予告）
[▶ 動画 4:58 から見る](video:linear_algebra_08_1@4:58)

標準基底 $E = (e_1, e_2)$ での表現行列が $A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$ である線形変換を、新基底 $E' = \left(\begin{pmatrix} 1 \\ 1 \end{pmatrix}, \begin{pmatrix} 1 \\ -1 \end{pmatrix}\right)$ で表します。

1. 新基底ベクトルの標準座標を列に並べると、基底変換行列は
   $$P = \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$$
2. $2 \times 2$ の逆行列公式で $ad - bc = 1\cdot(-1) - 1\cdot 1 = -2 \neq 0$ より
   $$P^{-1} = -\frac{1}{2}\begin{pmatrix} -1 & -1 \\ -1 & 1 \end{pmatrix} = \begin{pmatrix} 1/2 & 1/2 \\ 1/2 & -1/2 \end{pmatrix}$$
3. 積 $AP$ と $B = P^{-1}AP$ を順に計算すると
   $$AP = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix} = \begin{pmatrix} 3 & 1 \\ 3 & -1 \end{pmatrix}$$
   $$B = P^{-1}AP = \begin{pmatrix} 1/2 & 1/2 \\ 1/2 & -1/2 \end{pmatrix}\begin{pmatrix} 3 & 1 \\ 3 & -1 \end{pmatrix} = \begin{pmatrix} 3 & 0 \\ 0 & 1 \end{pmatrix}$$

非対角成分があった行列 $A$ が、適切な基底 $E'$ のもとでは対角行列 $\begin{pmatrix} 3 & 0 \\ 0 & 1 \end{pmatrix}$ になりました。このような「表現行列を対角行列にする特別な基底」を系統的に見つけるのが、第10回「固有値・固有ベクトルと対角化」の主題です。
:::

### 5.4 相似不変量

同じ線形変換 $f : V \to V$ を異なる基底で表現すると行列の成分は変わりますが、線形変換そのものに固有の性質は基底の取り方によらず保たれます。このように相似な行列どうしで必ず一致する量を**相似不変量**といいます。

:::theorem 相似不変量（階数・トレース）
$n \times n$ 行列 $A, B$ が相似（$B = P^{-1}AP$、$P$ は正則）ならば、次が成り立つ。

1. **階数の不変性**：$\operatorname{rank} B = \operatorname{rank} A$
2. **トレースの不変性**：$\operatorname{tr} B = \operatorname{tr} A$
:::

主例 (b) で確かめると、$A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$ と $B = \begin{pmatrix} 3 & 0 \\ 0 & 1 \end{pmatrix}$ はどちらも $\operatorname{rank} = 2$、$\operatorname{tr} A = 2 + 2 = 4 = 3 + 1 = \operatorname{tr} B$ で確かに一致しています。

:::note これから増える相似不変量と注意点
- 第9回「行列式」では3つ目の相似不変量である**行列式** $\det(P^{-1}AP) = \det A$ を、第10回「固有値・固有ベクトルと対角化」では4つ目の相似不変量である**特性多項式** $\det(\lambda I - B) = \det(\lambda I - A)$ と固有値を学びます。
- 逆に「階数とトレースが等しい」ことは相似であるための**必要条件**にすぎず、十分条件ではありません。たとえば $I_2 = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$ と $J = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ はどちらも階数 $2$・トレース $2$ ですが相似ではありません（演習の問7で証明します）。
:::

## 6. 導出・証明

講義で扱う定理を、省略せずにすべて証明します。

### 6.1 座標写像が同型であることの証明

[▶ 動画 0:59 から見る](video:linear_algebra_08_1@0:59)

:::proof 座標写像 $\Phi_E : V \to K^n$ が同型写像であること
基底 $E = (v_1, \dots, v_n)$ に対し、任意の $u, v \in V$ を $u = \sum_{i=1}^n x_i v_i$、$v = \sum_{i=1}^n y_i v_i$ と表す（$[u]_E = (x_1, \dots, x_n)^{\mathsf T}$、$[v]_E = (y_1, \dots, y_n)^{\mathsf T}$）。

1. **線形性**：ベクトル空間の公理より
   $$u + v = \sum_{i=1}^{n} (x_i + y_i) v_i, \qquad c u = \sum_{i=1}^{n} (c x_i) v_i \quad (c \in K)$$
   座標の一意性より $[u + v]_E = (x_1 + y_1, \dots, x_n + y_n)^{\mathsf T} = [u]_E + [v]_E$、$[cu]_E = (c x_1, \dots, c x_n)^{\mathsf T} = c[u]_E$ が成り立つ。
2. **単射性**：線形写像が単射であることは $\operatorname{Ker}\Phi_E = \{0\}$ と同値である。$[v]_E = 0 \in K^n$ とすると $x_1 = \cdots = x_n = 0$ なので $v = \sum_{i=1}^n 0\cdot v_i = 0$。よって単射である。（あるいは $[u]_E = [v]_E$ なら $x_i = y_i$ より $u = v$ としても直接わかる。）
3. **全射性**：任意の列ベクトル $(x_1, \dots, x_n)^{\mathsf T} \in K^n$ に対し、$v := \sum_{i=1}^n x_i v_i \in V$ を作れば、定義より $[v]_E = (x_1, \dots, x_n)^{\mathsf T}$ である。よって全射である。

以上より $\Phi_E$ は線形な全単射（同型写像）であり、$V \cong K^n$ が成り立つ。∎
:::

### 6.2 表現行列の基本定理と合成公式の証明

[▶ 動画 1:49 から見る](video:linear_algebra_08_1@1:49)

:::proof 表現行列の基本定理 $[f(v)]_F = A[v]_E$ と一意性
任意の $v \in V$ を基底 $E = (v_1, \dots, v_n)$ で $v = \sum_{j=1}^n x_j v_j$ と表すと $[v]_E = (x_1, \dots, x_n)^{\mathsf T}$ である。まず $f$ の線形性から

$$f(v) = f\!\left(\sum_{j=1}^{n} x_j v_j\right) = \sum_{j=1}^{n} x_j f(v_j)$$

次に座標写像 $[\,\cdot\,]_F : W \to K^m$ の線形性（定理 5.1）を使うと

$$[f(v)]_F = \left[\sum_{j=1}^{n} x_j f(v_j)\right]_F = \sum_{j=1}^{n} x_j [f(v_j)]_F$$

ここで、行列と列ベクトルの積は「行列の各列の線形結合」に等しいから、$A = \bigl[\,[f(v_1)]_F \ \cdots \ [f(v_n)]_F\,\bigr]$ を用いて

$$\sum_{j=1}^{n} x_j [f(v_j)]_F = \bigl[\,[f(v_1)]_F \;\; \cdots \;\; [f(v_n)]_F\,\bigr] \begin{pmatrix} x_1 \\ \vdots \\ x_n \end{pmatrix} = A [v]_E$$

が得られる。

一意性も直ちに従う：もし行列 $A'$ がすべての $v \in V$ で $[f(v)]_F = A'[v]_E$ を満たせば、$v = v_j$ を代入したとき $[v_j]_E = e_j$（$K^n$ の標準基底）なので、$A'$ の第 $j$ 列 $= A' e_j = [f(v_j)]_F = A$ の第 $j$ 列となり、$A' = A$ である。∎
:::

:::proof 合成写像の表現行列が $BA$ であること
[▶ 動画 2:22 から見る](video:linear_algebra_08_1@2:22)

任意の $v \in V$ に対し、基本定理を $g$ と $f$ に順に適用し、行列積の結合法則を用いると

$$[(g \circ f)(v)]_G = [g(f(v))]_G = B [f(v)]_F = B\bigl(A [v]_E\bigr) = (BA)[v]_E$$

となる。表現行列の一意性（上の証明の後半）より、$g \circ f$ の基底 $E, G$ に関する表現行列は積 $BA$ に等しい。∎
:::

### 6.3 座標変換公式・$P$ の正則性・基底変換公式 $B = P^{-1}AP$ の証明

:::proof 座標変換 $[v]_E = P[v]_{E'}$ と $P$ の正則性
[▶ 動画 4:12 から見る](video:linear_algebra_08_1@4:12)

1. **$[v]_E = P[v]_{E'}$ の証明**：任意の $v \in V$ を新基底 $E' = (v_1', \dots, v_n')$ で $v = \sum_{j=1}^n y_j v_j'$ と表すと $[v]_{E'} = (y_1, \dots, y_n)^{\mathsf T}$ である。座標写像 $[\,\cdot\,]_E$ の線形性より
   $$[v]_E = \left[\sum_{j=1}^{n} y_j v_j'\right]_E = \sum_{j=1}^{n} y_j [v_j']_E = \bigl[\,[v_1']_E \;\; \cdots \;\; [v_n']_E\,\bigr]\begin{pmatrix} y_1 \\ \vdots \\ y_n \end{pmatrix} = P[v]_{E'}$$
   （あるいは $P$ が恒等写像 $\operatorname{id}_V : (V, E') \to (V, E)$ の表現行列であることから、基本定理より $[\operatorname{id}_V(v)]_E = P[v]_{E'}$ としてもよい。）
2. **$P$ の正則性**：役割を入れ替えて、$E'$ から $E$ への逆向きの基底変換行列 $Q = \bigl[\,[v_1]_{E'} \ \cdots \ [v_n]_{E'}\,\bigr]$ を作ると、上と同様に任意の $v \in V$ で $[v]_{E'} = Q[v]_E$ が成り立つ。したがって任意の $v \in V$ に対し
   $$[v]_E = P[v]_{E'} = P(Q[v]_E) = (PQ)[v]_E$$
   座標写像 $[\,\cdot\,]_E : V \to K^n$ は全射なので、$[v]_E$ は $K^n$ の標準基底 $e_1, \dots, e_n$ をすべてとり得る。よって $(PQ)e_j = e_j$（$j = 1, \dots, n$）から $PQ = I_n$ が従う。同様にして $QP = I_n$ も得られる（あるいは正方行列で片側逆行列があれば正則であるという第4回の定理からも直ちに従う）。よって $P$ は正則で $P^{-1} = Q$ である。
   なお、同型写像の合成 $\Phi_E \circ \Phi_{E'}^{-1} : K^n \to K^n$ が $y \mapsto Py$ に対応することからも、全単射な線形変換の行列として $P$ の正則性がわかる。∎
:::

:::proof 基底変換の公式 $B = P^{-1}AP$
[▶ 動画 4:32 から見る](video:linear_algebra_08_1@4:32)

任意の $v \in V$ に対し、$[f(v)]_E$ を2通りの経路で計算する。

- **経路①（$E'$ で写してから $E$ へ戻す）**：座標変換と $E'$ での表現行列 $B$ の性質より
  $$[f(v)]_E = P[f(v)]_{E'} = P\bigl(B[v]_{E'}\bigr) = (PB)[v]_{E'}$$
- **経路②（$E$ へ戻してから $E$ で写す）**：$E$ での表現行列 $A$ の性質と座標変換より
  $$[f(v)]_E = A[v]_E = A\bigl(P[v]_{E'}\bigr) = (AP)[v]_{E'}$$

両者は同じベクトル $[f(v)]_E$ なので、任意の $v \in V$ に対して $(PB)[v]_{E'} = (AP)[v]_{E'}$ が成り立つ。座標写像 $\Phi_{E'} : V \to K^n$ は全射であるから、任意の列ベクトル $y \in K^n$ に対して $(PB)y = (AP)y$ となる。特に $y = e_j$（$j = 1, \dots, n$）をとると $PB$ と $AP$ の第 $j$ 列がすべて一致し、

$$PB = AP$$

を得る。$P$ は正則なので両辺に左から $P^{-1}$ を掛けて

$$B = P^{-1}AP$$

が証明された。∎
:::

### 6.4 相似不変量（階数・トレース）の証明

:::proof 階数の相似不変性 $\operatorname{rank}(P^{-1}AP) = \operatorname{rank} A$
[▶ 動画 6:28 から見る](video:linear_algebra_08_1@6:28)

第7回（確認問題 3）で示した積の階数不等式 $\operatorname{rank}(XY) \leq \min(\operatorname{rank} X, \operatorname{rank} Y)$ を用いる。まず $B = P^{-1}AP$ について

$$\operatorname{rank} B = \operatorname{rank}\bigl(P^{-1}(AP)\bigr) \leq \operatorname{rank}(AP) \leq \operatorname{rank} A$$

一方、$B = P^{-1}AP$ の左から $P$、右から $P^{-1}$ を掛けると $A = PBP^{-1}$ となるので、同じ不等式を再び適用して

$$\operatorname{rank} A = \operatorname{rank}\bigl(P(BP^{-1})\bigr) \leq \operatorname{rank}(BP^{-1}) \leq \operatorname{rank} B$$

したがって $\operatorname{rank} B \leq \operatorname{rank} A \leq \operatorname{rank} B$ より $\operatorname{rank} B = \operatorname{rank} A$ が成り立つ。∎
:::

:::proof トレースの巡回性と相似不変性 $\operatorname{tr}(P^{-1}AP) = \operatorname{tr} A$
[▶ 動画 6:37 から見る](video:linear_algebra_08_1@6:37)

**補題**：任意の $n \times n$ 行列 $X = (x_{ij}),\; Y = (y_{ij})$ に対し $\operatorname{tr}(XY) = \operatorname{tr}(YX)$ が成り立つ。（実は $X$ が $m \times n$、$Y$ が $n \times m$ でも同じ計算で成り立つ。）

行列積の $(i, i)$ 成分は $(XY)_{ii} = \sum_{k=1}^n x_{ik} y_{ki}$ であるから、有限和の順序を交換して

$$\operatorname{tr}(XY) = \sum_{i=1}^{n} (XY)_{ii} = \sum_{i=1}^{n} \sum_{k=1}^{n} x_{ik} y_{ki} = \sum_{k=1}^{n} \sum_{i=1}^{n} y_{ki} x_{ik} = \sum_{k=1}^{n} (YX)_{kk} = \operatorname{tr}(YX)$$

**本定理の証明**：$B = P^{-1}AP$ に対し、$X = P^{-1}A,\; Y = P$ とおいて補題を適用すると

$$\operatorname{tr}(P^{-1}AP) = \operatorname{tr}\bigl((P^{-1}A)P\bigr) = \operatorname{tr}\bigl(P(P^{-1}A)\bigr) = \operatorname{tr}(I_n A) = \operatorname{tr} A$$

が成り立つ。$P^{-1}$ と $P$ が隣り合うように巡回させるのが要点である。∎
:::

## 7. 図解・グラフ

:::figure{src="figures/commutative_diagram.svg" alt="左は線形写像 f と表現行列 A の可換図式、右は旧基底 E の表現行列 A と新基底 E' の表現行列 B を基底変換行列 P で結ぶ可換図式。"}
**図1** 可換図式。左は表現行列の基本定理 $[f(v)]_F = A[v]_E$（上の道と下の道が一致）、右は基底変換の図式 $PB = AP \Rightarrow B = P^{-1}AP$ を表します。[▶ 動画 2:09 から見る](video:linear_algebra_08_1@2:09)
:::

:::figure{src="figures/basis_coords.svg" alt="同じ平面ベクトル v=(4,2)^T を左の標準基底 E と右の斜交基底 E'=((1,1)^T,(1,-1)^T) で分解した図。座標は (4,2)^T から (3,1)^T に変わる。"}
**図2** 同じベクトル $v$ の異なる基底での見え方。矢印そのものは同じですが、標準基底 $E$ では $[v]_E = (4, 2)^{\mathsf T}$、新基底 $E' = (v_1', v_2')$ では $v = 3v_1' + 1v_2'$ より $[v]_{E'} = (3, 1)^{\mathsf T}$ となり、$P[v]_{E'} = [v]_E$ を満たします。
:::

:::figure{src="figures/slant_grid_transform.svg" alt="行列 A=[[2,1],[1,2]] による平面の変換。左の標準基底では単位正方形が斜めの平行四辺形に変形するが、右の斜交基底 E' では各軸に沿って3倍と1倍に伸びるだけに見える。"}
**図3** 主例 (b) の幾何学的な意味（[▶ 動画 5:51 から見る](video:linear_algebra_08_1@5:51)）。左の標準基底では単位正方形が斜めにひし形へ引き伸ばされますが、右の斜交基底 $E'$ の格子で見ると $v_1'$ 方向に $3$ 倍・$v_2'$ 方向に $1$ 倍という単純な伸縮（$B = \operatorname{diag}(3, 1)$）であることが一目でわかります。
:::

:::figure{src="figures/reflection_basis.svg" alt="直線 y=x に関する鏡映 S=[[0,1],[1,0]] の図。v1'=(1,1)^T は不変、v2'=(1,-1)^T は反転し、ベクトル u=(3,1)^T が Su=(1,3)^T に移る。"}
**図4** 鏡映 $S = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$（演習の問2）の幾何学的な意味。$y = x$ に沿う $v_1' = (1, 1)^{\mathsf T}$ はそのまま（$\times 1$）、直交する $v_2' = (1, -1)^{\mathsf T}$ は向きが反転（$\times (-1)$）するため、基底 $E'$ での表現行列は $\operatorname{diag}(1, -1)$ になります。
:::

## 8. 応用例

### 8.1 基底変換による行列のべき乗 $A^k$ の計算

主例 (b) で得た関係 $B = P^{-1}AP$ は、逆に見ると $A = PBP^{-1}$ です。これを $k$ 乗すると、隣り合う $P^{-1}P = I$ が次々に打ち消し合い、

$$A^k = (PBP^{-1})^k = P B^k P^{-1}$$

となります（問6 (2) で帰納法により証明します）。対角行列 $B = \begin{pmatrix} 3 & 0 \\ 0 & 1 \end{pmatrix}$ の $k$ 乗は対角成分を $k$ 乗するだけなので、任意の非負整数 $k$ について

$$A^k = \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}\begin{pmatrix} 3^k & 0 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1/2 & 1/2 \\ 1/2 & -1/2 \end{pmatrix} = \frac{1}{2}\begin{pmatrix} 3^k + 1 & 3^k - 1 \\ 3^k - 1 & 3^k + 1 \end{pmatrix}$$

が一挙に求まります。たとえば $k = 2$ で $A^2 = \begin{pmatrix} 5 & 4 \\ 4 & 5 \end{pmatrix}$、$k = 5$ で $A^5 = \begin{pmatrix} 122 & 121 \\ 121 & 122 \end{pmatrix}$ です。漸化式やマルコフ連鎖・連立微分方程式の長期挙動を解析する強力な手法（第10回）の土台が、まさにこの基底変換公式です。

### 8.2 多項式空間での基底変換とテイラー展開

主例 (a) の多項式空間 $P_2$ で、標準基底 $E = (1, x, x^2)$ の代わりに $x = 1$ のまわりの基底 $E' = (1, x-1, (x-1)^2)$ を考えてみましょう。新基底を $E$ で展開すると

$$1 = 1, \qquad x - 1 = -1 + x, \qquad (x - 1)^2 = 1 - 2x + x^2$$

なので、$E$ から $E'$ への基底変換行列 $P$ とその逆行列 $P^{-1}$ は

$$P = \begin{pmatrix} 1 & -1 & 1 \\ 0 & 1 & -2 \\ 0 & 0 & 1 \end{pmatrix}, \qquad P^{-1} = \begin{pmatrix} 1 & 1 & 1 \\ 0 & 1 & 2 \\ 0 & 0 & 1 \end{pmatrix}$$

となります。ここで $p(x) = 3 + 2x + 5x^2$ の新座標 $[p]_{E'}$ を求めると

$$[p]_{E'} = P^{-1}[p]_E = \begin{pmatrix} 1 & 1 & 1 \\ 0 & 1 & 2 \\ 0 & 0 & 1 \end{pmatrix}\begin{pmatrix} 3 \\ 2 \\ 5 \end{pmatrix} = \begin{pmatrix} 10 \\ 12 \\ 5 \end{pmatrix}$$

つまり $3 + 2x + 5x^2 = 10 + 12(x-1) + 5(x-1)^2$ です。これは $p(x)$ の $x = 1$ まわりのテイラー展開（[テイラー展開とマクローリン展開](text:calc_03_taylor)）にほかなりません——多項式の展開中心をずらす操作は、線型代数の目で見れば基底変換そのものです。さらに微分 $D$ の $E'$ での表現行列を計算すると

$$P^{-1}AP = \begin{pmatrix} 1 & 1 & 1 \\ 0 & 1 & 2 \\ 0 & 0 & 1 \end{pmatrix}\begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 2 \\ 0 & 0 & 0 \end{pmatrix}\begin{pmatrix} 1 & -1 & 1 \\ 0 & 1 & -2 \\ 0 & 0 & 1 \end{pmatrix} = \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 2 \\ 0 & 0 & 0 \end{pmatrix} = A$$

となり、元の行列と完全に一致します。これは $\frac{d}{dx}(x-1)^k = k(x-1)^{k-1}$ という「微分の平行移動不変性」が行列の等式 $P^{-1}AP = A$ として現れたものです。

### 8.3 他分野とのつながりと Python による検算

- **コンピュータグラフィックス（CG）**：3D モデルの座標は「ローカル座標 $\to$ ワールド座標 $\to$ カメラ座標」と次々に基底変換され、回転や拡大縮小の変換行列は各座標系の間で $P^{-1}AP$ の形で翻訳されます。
- **物理学（剛体と振動）**：剛体の慣性テンソルや連成振り子の運動方程式では、基底を「主軸」や「基準振動モード」に取り替えることで成分どうしの結合が消え、独立な1次元運動に分解されます（第12回で学ぶスペクトル定理に直結します）。
- **多変数微分積分（座標変換とヤコビ行列）**：非線形な座標変換 $x = \varphi(u)$ でも、点の近傍での微小変化はヤコビ行列 $J_\varphi$ による線形な基底変換として振る舞い、合成写像の微分はヤコビ行列の積 $J_{G\circ F} = J_G J_F$ になります（[連鎖律・高次偏微分・多変数テイラー](text:calc_08_chain_rule_taylor)）。

:::code{lang="python" title="Python（sympy）で基底変換と相似不変量を確かめる"}
```python
import sympy as sp

A = sp.Matrix([[2, 1], [1, 2]])
P = sp.Matrix([[1, 1], [1, -1]])
B = P.inv() * A * P

print("P^{-1} =", P.inv())           # Matrix([[1/2, 1/2], [1/2, -1/2]])
print("B = P^{-1}AP =", B)           # Matrix([[3, 0], [0, 1]])
print("rank:", A.rank(), B.rank())   # 2 2
print("tr:  ", A.trace(), B.trace()) # 4 4
print("A^5 == P B^5 P^{-1}:", A**5 == P * (B**5) * P.inv())  # True
```
:::

## 9. 演習問題と解答

まず自分で紙に書いて解いてから、「解答を見る」を開いてください。問1〜問3 は講義の確認問題です（出題 [▶ 動画 7:09 から見る](video:linear_algebra_08_1@7:09)）。

:::exercise{id="q1"} 問1（講義の確認問題 1：微分作用素の表現行列）
微分 $D : P_2 \to P_2$ の基底 $E = (1, x, x^2)$ に関する表現行列を求め、$p(x) = 1 - x + 4x^2$ の導関数を行列計算で求めよ。[▶ 動画 7:44 から見る](video:linear_algebra_08_1@7:44)

:::solution
基底 $E = (1, x, x^2)$ の各ベクトルの像は $D(1) = 0$、$D(x) = 1$、$D(x^2) = 2x$ であるから、それぞれの $E$ 座標 $(0,0,0)^{\mathsf T}, (1,0,0)^{\mathsf T}, (0,2,0)^{\mathsf T}$ を列に並べて、表現行列は

$$A = \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 2 \\ 0 & 0 & 0 \end{pmatrix}$$

次に $p(x) = 1 - x + 4x^2$ の $E$ 座標は $[p]_E = \begin{pmatrix} 1 \\ -1 \\ 4 \end{pmatrix}$ なので、

$$[D(p)]_E = A [p]_E = \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 2 \\ 0 & 0 & 0 \end{pmatrix}\begin{pmatrix} 1 \\ -1 \\ 4 \end{pmatrix} = \begin{pmatrix} -1 \\ 8 \\ 0 \end{pmatrix}$$

これを基底 $E$ の多項式に戻すと $p'(x) = -1\cdot 1 + 8\cdot x + 0\cdot x^2 = -1 + 8x$（通常の微分 $(1 - x + 4x^2)' = -1 + 8x$ と一致）。

**答え**：表現行列 $\begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 2 \\ 0 & 0 & 0 \end{pmatrix}$、導関数 $p'(x) = -1 + 8x$。
:::
:::

:::exercise{id="q2"} 問2（講義の確認問題 2：鏡映の基底変換）
鏡映 $S = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ の基底 $E' = \left(\begin{pmatrix} 1 \\ 1 \end{pmatrix}, \begin{pmatrix} 1 \\ -1 \end{pmatrix}\right)$ に関する表現行列を、次の2通りで求めよ。[▶ 動画 8:18 から見る](video:linear_algebra_08_1@8:18)

1. 表現行列の定義から直接求める。
2. 基底変換の公式 $P^{-1}SP$ で計算する。

:::solution
$v_1' = \begin{pmatrix} 1 \\ 1 \end{pmatrix},\; v_2' = \begin{pmatrix} 1 \\ -1 \end{pmatrix}$ とおく。

1. **定義から直接求める**：
   $$S v_1' = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} 1 \\ 1 \end{pmatrix} = \begin{pmatrix} 1 \\ 1 \end{pmatrix} = 1\cdot v_1' + 0\cdot v_2' \implies [Sv_1']_{E'} = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$$
   $$S v_2' = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} 1 \\ -1 \end{pmatrix} = \begin{pmatrix} -1 \\ 1 \end{pmatrix} = 0\cdot v_1' + (-1)\cdot v_2' \implies [Sv_2']_{E'} = \begin{pmatrix} 0 \\ -1 \end{pmatrix}$$
   これらを列に並べて、新表現行列は $\begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$。

2. **公式 $P^{-1}SP$ で求める**：
   標準基底から $E'$ への基底変換行列は $P = \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$、逆行列は $P^{-1} = \begin{pmatrix} 1/2 & 1/2 \\ 1/2 & -1/2 \end{pmatrix}$。
   $$SP = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix} = \begin{pmatrix} 1 & -1 \\ 1 & 1 \end{pmatrix}$$
   $$P^{-1}SP = \begin{pmatrix} 1/2 & 1/2 \\ 1/2 & -1/2 \end{pmatrix}\begin{pmatrix} 1 & -1 \\ 1 & 1 \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$$

どちらの方法でも $\begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$ に一致する（直線 $y = x$ の方向 $v_1'$ は不変、直交方向 $v_2'$ が反転する、図4参照）。

**答え**：$\begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$。
:::
:::

:::exercise{id="q3"} 問3（講義の確認問題 3：相似な行列のトレース）
相似な $n \times n$ 行列のトレースが等しいこと、すなわち任意の $n \times n$ 行列 $A$ と正則行列 $P$ に対して $\operatorname{tr}(P^{-1}AP) = \operatorname{tr} A$ が成り立つことを証明せよ。[▶ 動画 9:19 から見る](video:linear_algebra_08_1@9:19)

:::solution
まず、任意の $n \times n$ 行列 $X = (x_{ij}),\; Y = (y_{ij})$ に対して $\operatorname{tr}(XY) = \operatorname{tr}(YX)$ を示す。行列積の対角成分は $(XY)_{ii} = \sum_{k=1}^n x_{ik} y_{ki}$ なので、和の順序を入れ替えて

$$\operatorname{tr}(XY) = \sum_{i=1}^{n} (XY)_{ii} = \sum_{i=1}^{n} \sum_{k=1}^{n} x_{ik} y_{ki} = \sum_{k=1}^{n} \sum_{i=1}^{n} y_{ki} x_{ik} = \sum_{k=1}^{n} (YX)_{kk} = \operatorname{tr}(YX)$$

これを $X = P^{-1}A,\; Y = P$ に適用すると、

$$\operatorname{tr}(P^{-1}AP) = \operatorname{tr}\bigl((P^{-1}A)P\bigr) = \operatorname{tr}\bigl(P(P^{-1}A)\bigr) = \operatorname{tr}(I_n A) = \operatorname{tr} A$$

よって相似な行列のトレースは等しい。∎
:::
:::

:::exercise{id="q4"} 問4（$\mathbb{R}^2$ での基底変換と座標の検算）
$\mathbb{R}^2$ の線形変換 $f$ の標準基底 $E$ に関する表現行列が $A = \begin{pmatrix} 4 & -2 \\ 1 & 1 \end{pmatrix}$ であるとする。新基底 $E' = \left(\begin{pmatrix} 2 \\ 1 \end{pmatrix}, \begin{pmatrix} 1 \\ 1 \end{pmatrix}\right)$ について、次を求めよ。

1. $E$ から $E'$ への基底変換行列 $P$ とその逆行列 $P^{-1}$。
2. 新基底 $E'$ に関する $f$ の表現行列 $B = P^{-1}AP$。
3. ベクトル $v = \begin{pmatrix} 5 \\ 3 \end{pmatrix}$ の新座標 $[v]_{E'}$ と $[f(v)]_{E'}$ を求め、$P[f(v)]_{E'} = A[v]_E$ が成り立つことを検算せよ。

:::solution
1. 新基底ベクトルを列に並べて $P = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$。$ad - bc = 2\cdot 1 - 1\cdot 1 = 1 \neq 0$ より
   $$P^{-1} = \begin{pmatrix} 1 & -1 \\ -1 & 2 \end{pmatrix}$$
2. $AP$ と $B = P^{-1}AP$ を順に計算すると
   $$AP = \begin{pmatrix} 4 & -2 \\ 1 & 1 \end{pmatrix}\begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix} = \begin{pmatrix} 6 & 2 \\ 3 & 2 \end{pmatrix}$$
   $$B = P^{-1}AP = \begin{pmatrix} 1 & -1 \\ -1 & 2 \end{pmatrix}\begin{pmatrix} 6 & 2 \\ 3 & 2 \end{pmatrix} = \begin{pmatrix} 3 & 0 \\ 0 & 2 \end{pmatrix}$$
   （トレースの検算：$\operatorname{tr} A = 4 + 1 = 5 = 3 + 2 = \operatorname{tr} B$。）
3. 座標変換公式 $[v]_{E'} = P^{-1}[v]_E$ より
   $$[v]_{E'} = \begin{pmatrix} 1 & -1 \\ -1 & 2 \end{pmatrix}\begin{pmatrix} 5 \\ 3 \end{pmatrix} = \begin{pmatrix} 2 \\ 1 \end{pmatrix}, \qquad [f(v)]_{E'} = B[v]_{E'} = \begin{pmatrix} 3 & 0 \\ 0 & 2 \end{pmatrix}\begin{pmatrix} 2 \\ 1 \end{pmatrix} = \begin{pmatrix} 6 \\ 2 \end{pmatrix}$$
   検算すると
   $$P[f(v)]_{E'} = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}\begin{pmatrix} 6 \\ 2 \end{pmatrix} = \begin{pmatrix} 14 \\ 8 \end{pmatrix}, \qquad A[v]_E = \begin{pmatrix} 4 & -2 \\ 1 & 1 \end{pmatrix}\begin{pmatrix} 5 \\ 3 \end{pmatrix} = \begin{pmatrix} 14 \\ 8 \end{pmatrix}$$
   となり完全に一致する。

**答え**：(1) $P = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix},\; P^{-1} = \begin{pmatrix} 1 & -1 \\ -1 & 2 \end{pmatrix}$、(2) $B = \begin{pmatrix} 3 & 0 \\ 0 & 2 \end{pmatrix}$、(3) $[v]_{E'} = \begin{pmatrix} 2 \\ 1 \end{pmatrix},\; [f(v)]_{E'} = \begin{pmatrix} 6 \\ 2 \end{pmatrix}$（共通の値 $A[v]_E = P[f(v)]_{E'} = \begin{pmatrix} 14 \\ 8 \end{pmatrix}$）。
:::
:::

:::exercise{id="q5"} 問5（3次元の基底変換と掃き出し法による逆行列）
多項式空間 $P_2$ 上の線形変換 $T(p)(x) = p(x + 1)$（多項式の平行移動）について、次を求めよ。

1. 基底 $E = (1, x, x^2)$ に関する $T$ の表現行列 $M$。
2. 新基底 $E' = (1,\; 1 + x,\; 1 + x + x^2)$ への基底変換行列 $P$ を作り、拡大行列 $(P \mid I_3)$ の行基本変形で $P^{-1}$ を求めよ。
3. 新基底 $E'$ に関する $T$ の表現行列 $M' = P^{-1}MP$ を求めよ。

:::solution
1. 各基底ベクトルの像と $E$ 座標は
   - $T(1) = 1 \implies (1, 0, 0)^{\mathsf T}$
   - $T(x) = x + 1 = 1 + x \implies (1, 1, 0)^{\mathsf T}$
   - $T(x^2) = (x + 1)^2 = 1 + 2x + x^2 \implies (1, 2, 1)^{\mathsf T}$

   よって表現行列は
   $$M = \begin{pmatrix} 1 & 1 & 1 \\ 0 & 1 & 2 \\ 0 & 0 & 1 \end{pmatrix}$$

2. 新基底ベクトル $1,\; 1+x,\; 1+x+x^2$ の $E$ 座標を列に並べて
   $$P = \begin{pmatrix} 1 & 1 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{pmatrix}$$
   拡大行列 $(P \mid I_3)$ を掃き出すと、
   $$\left(\begin{array}{ccc|ccc} 1 & 1 & 1 & 1 & 0 & 0 \\ 0 & 1 & 1 & 0 & 1 & 0 \\ 0 & 0 & 1 & 0 & 0 & 1 \end{array}\right) \xrightarrow{R_1 - R_2} \left(\begin{array}{ccc|ccc} 1 & 0 & 0 & 1 & -1 & 0 \\ 0 & 1 & 1 & 0 & 1 & 0 \\ 0 & 0 & 1 & 0 & 0 & 1 \end{array}\right) \xrightarrow{R_2 - R_3} \left(\begin{array}{ccc|ccc} 1 & 0 & 0 & 1 & -1 & 0 \\ 0 & 1 & 0 & 0 & 1 & -1 \\ 0 & 0 & 1 & 0 & 0 & 1 \end{array}\right)$$
   よって $P^{-1} = \begin{pmatrix} 1 & -1 & 0 \\ 0 & 1 & -1 \\ 0 & 0 & 1 \end{pmatrix}$。

3. $MP$ と $M' = P^{-1}MP$ を計算すると
   $$MP = \begin{pmatrix} 1 & 1 & 1 \\ 0 & 1 & 2 \\ 0 & 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 1 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{pmatrix} = \begin{pmatrix} 1 & 2 & 3 \\ 0 & 1 & 3 \\ 0 & 0 & 1 \end{pmatrix}$$
   $$M' = P^{-1}MP = \begin{pmatrix} 1 & -1 & 0 \\ 0 & 1 & -1 \\ 0 & 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 2 & 3 \\ 0 & 1 & 3 \\ 0 & 0 & 1 \end{pmatrix} = \begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 2 \\ 0 & 0 & 1 \end{pmatrix}$$
   （検算：$T(1+x+x^2) = 1 + (1+x) + (1+2x+x^2) = 3 + 3x + x^2 = 0\cdot 1 + 2(1+x) + 1(1+x+x^2)$ なので第3列は $(0, 2, 1)^{\mathsf T}$ で一致。また $\operatorname{tr} M = 3 = \operatorname{tr} M'$。）

**答え**：(1) $M = \begin{pmatrix} 1 & 1 & 1 \\ 0 & 1 & 2 \\ 0 & 0 & 1 \end{pmatrix}$、(2) $P = \begin{pmatrix} 1 & 1 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{pmatrix},\; P^{-1} = \begin{pmatrix} 1 & -1 & 0 \\ 0 & 1 & -1 \\ 0 & 0 & 1 \end{pmatrix}$、(3) $M' = \begin{pmatrix} 1 & 1 & 0 \\ 0 & 1 & 2 \\ 0 & 0 & 1 \end{pmatrix}$。
:::
:::

:::exercise{id="q6"} 問6（証明：相似の同値関係とべき乗・逆行列）
$n \times n$ 行列の相似関係 $A \sim B$ について、次を証明せよ。

1. 相似関係 $\sim$ は同値関係である（反射律・対称律・推移律を満たす）。
2. $B = P^{-1}AP$（$P$ は正則）のとき、任意の整数 $k \geq 0$ に対して $B^k = P^{-1}A^k P$ が成り立つ。さらに $A$ が正則ならば $B$ も正則であり、$B^{-1} = P^{-1}A^{-1}P$ が成り立つ。

:::solution
1. **同値関係であること**：
   - **反射律**：単位行列 $I_n$ は正則で $A = I_n^{-1} A I_n$ だから $A \sim A$。
   - **対称律**：$A \sim B$ とすると、ある正則行列 $P$ で $B = P^{-1}AP$。$Q := P^{-1}$ も正則であり $Q^{-1} = P$ なので、$A = PBP^{-1} = Q^{-1}BQ$。よって $B \sim A$。
   - **推移律**：$A \sim B$ かつ $B \sim C$ とすると、正則行列 $P, Q$ が存在して $B = P^{-1}AP$、$C = Q^{-1}BQ$。すると $PQ$ は正則で $(PQ)^{-1} = Q^{-1}P^{-1}$ だから、
     $$C = Q^{-1}(P^{-1}AP)Q = (Q^{-1}P^{-1})A(PQ) = (PQ)^{-1}A(PQ)$$
     よって $A \sim C$。

2. **べき乗と逆行列**：
   - $k$ に関する数学的帰納法で示す。$k = 0$ のときは $B^0 = I_n = P^{-1} I_n P = P^{-1}A^0 P$ で成立。$k$ で $B^k = P^{-1}A^k P$ が成り立つと仮定すると、
     $$B^{k+1} = B^k B = (P^{-1}A^k P)(P^{-1}AP) = P^{-1}A^k (PP^{-1}) AP = P^{-1}A^{k+1}P$$
     よってすべての整数 $k \geq 0$ で $B^k = P^{-1}A^k P$ が成り立つ。
   - $A$ が正則ならば、$B = P^{-1}AP$ は正則行列の積なので正則であり、第4回の積の逆行列公式 $(XYZ)^{-1} = Z^{-1}Y^{-1}X^{-1}$ より
     $$B^{-1} = (P^{-1}AP)^{-1} = P^{-1} A^{-1} (P^{-1})^{-1} = P^{-1}A^{-1}P$$
     （直接 $B(P^{-1}A^{-1}P) = (P^{-1}AP)(P^{-1}A^{-1}P) = P^{-1}AA^{-1}P = I_n$ を確かめてもよい。）∎
:::
:::

:::exercise{id="q7"} 問7（概念・証明：相似でない反例と核の次元）
1. 2つの行列 $I_2 = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$ と $J = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ は階数もトレースも一致するが、互いに相似でないことを証明せよ。
2. 一般に $n \times n$ 行列 $A, B$ が $B = P^{-1}AP$（$P$ は正則）を満たすとき、任意の $x \in K^n$ に対して
   $$x \in \operatorname{Ker} B \iff Px \in \operatorname{Ker} A$$
   が成り立つことを示せ。また、これから $\dim \operatorname{Ker} B = \dim \operatorname{Ker} A$、ひいては $\operatorname{rank} B = \operatorname{rank} A$ が従うことを説明せよ。

:::solution
1. $I_2$ も $J$ もすでに上三角で対角成分がすべて $1$（あるいは $J$ の第1行から第2行を引けば $I_2$ になる）なので $\operatorname{rank} I_2 = \operatorname{rank} J = 2$、また $\operatorname{tr} I_2 = 1 + 1 = 2 = \operatorname{tr} J$ である。しかし、もし $I_2$ と $J$ が相似ならある正則行列 $P$ で $J = P^{-1} I_2 P$ となるはずだが、
   $$P^{-1} I_2 P = P^{-1} P = I_2 \neq J$$
   となり矛盾する。よって $I_2$ と $J$ は相似ではない。（単位行列と相似な行列は単位行列自身だけである。）

2. $P$ は正則（特に単射）なので、任意の $w \in K^n$ について $P^{-1}w = 0 \iff w = 0$ が成り立つ。したがって
   $$x \in \operatorname{Ker} B \iff Bx = 0 \iff P^{-1}APx = 0 \iff A(Px) = 0 \iff Px \in \operatorname{Ker} A$$
   これにより、同型写像 $x \mapsto Px$（$K^n \to K^n$）を $\operatorname{Ker} B$ に制限すると $\operatorname{Ker} B$ から $\operatorname{Ker} A$ への同型写像が得られる（逆写像は $y \mapsto P^{-1}y$）。よって $\dim \operatorname{Ker} B = \dim \operatorname{Ker} A$ である。
   さらに第7回の次元定理により $\operatorname{rank} B = n - \dim \operatorname{Ker} B = n - \dim \operatorname{Ker} A = \operatorname{rank} A$ が従う。∎
:::
:::

## 10. 関連する知識ノード

- 線型代数の教材：前回 [第07回 核・像と次元定理](text:la_07_kernel_image_rank)／次回 [第09回 行列式](text:la_09_determinant)。
- 前提：[ベクトル・線形結合と連立一次方程式](node:la_vectors_linear_systems) — 座標を求める連立一次方程式と掃き出し法。
- 前提：[行列と線形写像・逆行列](node:linear_algebra_matrix) — 標準基底での表現行列、合成と行列の積、逆行列と正則性。
- 前提：[ベクトル空間・基底・次元](node:vector_space_basis) — 多項式空間などの抽象ベクトル空間と、座標の一意性。
- 前提：[核・像と次元定理](node:kernel_image_rank) — 階数と次元定理、積の階数不等式。
- この回：[表現行列と基底変換](node:change_of_basis) — 座標写像による同型、表現行列、$B = P^{-1}AP$、相似不変量。
- 次の回：[行列式](node:determinant) — 3つ目の相似不変量 $\det A$ と、面積・体積の拡大率としての意味。
- 発展：[固有値・対角化とスペクトル定理（二次形式）](node:eigen_quadratic_form) — 表現行列を対角行列にする基底（主例 (b) の一般論）と、4つ目の相似不変量である特性多項式。
- 発展：[内積空間と直交化・最小二乗法](node:inner_product_orthogonal) — 長さや角度を保つ基底変換（正規直交基底と直交行列）。
- 関連（大学微分積分）：[連鎖律・高次偏微分・多変数テイラー](node:chain_rule_taylor)（[教材を読む](text:calc_08_chain_rule_taylor)） — 多変数の座標変換とヤコビ行列の積。
- 関連（大学微分積分）：[テイラーの定理とマクローリン展開](node:taylor_theorem)（[教材を読む](text:calc_03_taylor)） — 多項式の展開中心の変更は基底変換として理解できる（§8.2）。

:::note 第08回のまとめ
[▶ 動画 9:57 から見る](video:linear_algebra_08_1@9:57)

- 基底 $E = (v_1, \dots, v_n)$ を固定すると、座標写像 $v \mapsto [v]_E$ により $V \cong K^n$。
- 線形写像 $f : V \to W$ の表現行列 $A$ は「基底の像の座標を列に並べた行列」であり、$[f(v)]_F = A[v]_E$、合成 $g \circ f$ は積 $BA$ に対応する。
- 旧基底 $E$ から新基底 $E'$ への基底変換行列 $P$ は「新基底の旧座標を列に並べた行列」で、正則かつ $[v]_E = P[v]_{E'}$、表現行列は $B = P^{-1}AP$ に変換される。
- 相似な行列 $B = P^{-1}AP$ では階数 $\operatorname{rank} A$ とトレース $\operatorname{tr} A$ が不変であり、次回は3つ目の不変量である**行列式**へ進む。
:::
