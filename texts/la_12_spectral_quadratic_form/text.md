第10回で扱った行列 $A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$ の固有ベクトル $(1, 1)^\top$ と $(1, -1)^\top$ は、なぜたまたま直交していたのでしょうか。また、$5x^2 - 4xy + 8y^2 = 36$ のように $xy$ の項が混ざった方程式は、座標軸をどれだけ回転させれば見慣れた楕円の標準形になるのでしょうか。線型代数シリーズの最終回となる本章では、これらの問いに一挙に答える**実対称行列のスペクトル定理**を証明し、**二次形式の主軸変換**・**二次曲線の分類**・**正定値性の判定**へ応用します。

このテキストは講義動画（前編・後編）の内容を、動画を見なくても独立して学べる順に組み直したものです。各節や証明の頭にある「▶」のリンクから、動画の対応する場面へ直接移動できます。

## 1. 学習目的

この章を終えたとき、次のことができるようになるのが目標です。

1. 実対称行列の基本性質 $\langle Ax, y \rangle = \langle x, Ay \rangle$ を示し、**固有値がすべて実数であること**（定理1）と**相異なる固有値に属する固有ベクトルが直交すること**（定理2）を証明できる。
2. **スペクトル定理**（実対称行列 $\iff$ 直交行列で対角化可能）を、次数 $n$ に関する数学的帰納法で証明できる。
3. 2次・3次の実対称行列に対して、重複固有値がある場合のグラム＝シュミット直交化を含めて**直交対角化** $Q^\top A Q = D$ を計算できる。
4. **二次形式** $q(x) = x^\top A x$ に対応する対称行列 $A$ を一意に定め、**主軸変換** $x = Qy$ によって交差項を消去し標準形 $\sum \lambda_i y_i^2$ に直せる。
5. 2変数二次曲線 $q(x) = 1$ を固有値の符号から分類でき、**正定値性**を固有値条件および 2×2 の判定法・**シルヴェスターの判定法**で判定できる。
6. ヘッセ行列による多変数関数の極値判定や、特異値分解（SVD）・ジョルダン標準形・関数空間の線型代数とのつながり、および線型代数全12回の体系を見渡せる。

:::note 講義動画との対応
- 前編（固有値の実数性・直交性・スペクトル定理の証明・直交対角化）：[▶ 前編 0:00 から見る](video:linear_algebra_12_1@0:00)
- 後編（二次形式・主軸変換・二次曲線の分類・正定値性・確認問題・総まとめ）：[▶ 後編 0:00 から見る](video:linear_algebra_12_2@0:00)
:::

## 2. 前提知識

本章は第10回と第11回の合流点であり、シリーズ全体の道具を使います。あやふやな点があれば、リンク先の知識ノードで確認してください。

- **固有値・固有ベクトルと対角化**（[固有値・対角化とスペクトル定理（二次形式）](node:eigen_quadratic_form)、第10回）：特性多項式 $\chi_A(t) = \det(tI - A)$、固有空間 $V(\lambda) = \operatorname{Ker}(A - \lambda I)$、および正則行列による対角化 $P^{-1}AP = D$。
- **内積空間・グラム＝シュミット・直交行列**（[内積空間と直交化・最小二乗法](node:inner_product_orthogonal)、第11回）：
  - $\mathbb{R}^n$ の標準内積 $\langle x, y \rangle = x^\top y = \sum_{i=1}^n x_i y_i$ とノルム $\|x\| = \sqrt{\langle x, x \rangle}$。
  - 任意の基底から正規直交基底を作るグラム＝シュミットの直交化法。
  - **直交行列** $Q$（$Q^\top Q = I \iff Q^{-1} = Q^\top$）：長さと内積（角度）を保つ変換（$\langle Qx, Qy \rangle = \langle x, y \rangle$、$\|Qx\| = \|x\|$）。
- **行列式とトレース**（[行列式](node:determinant)、第09回）：$\det(P^{-1}AP) = \det A$、$\operatorname{tr}(P^{-1}AP) = \operatorname{tr} A$、および 2×2 行列での $\lambda_1 + \lambda_2 = \operatorname{tr} A$・$\lambda_1 \lambda_2 = \det A$。
- **複素数と代数学の基本定理**（[複素数と高次方程式](node:hs2_complex_equations)）：次数 $n \ge 1$ の多項式 $\chi_A(t)$ は複素数 $\mathbb{C}$ の範囲に必ず少なくとも1つの根をもつ。
- **数学的帰納法**（[数学的帰納法](node:mb_induction)）：スペクトル定理を次数 $n$ に関する帰納法で証明する。

## 3. 具体例：対称行列の直交性と斜めの楕円

定義と定理に入る前に、本章の2つの柱を具体的な行列と曲線で見ておきましょう。[▶ 前編 0:16 から見る](video:linear_algebra_12_1@0:16)

### 3.1 なぜ対称行列の固有ベクトルは直交するのか

第08回・第10回で扱った実対称行列 $A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$ と、対称でない行列 $B = \begin{pmatrix} 2 & 1 \\ 0 & 1 \end{pmatrix}$ を比べます。

- **$A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$（対称：$A^\top = A$）**：固有値は $\lambda_1 = 3, \lambda_2 = 1$、固有ベクトルはそれぞれ $v_1 = \begin{pmatrix} 1 \\ 1 \end{pmatrix}, v_2 = \begin{pmatrix} 1 \\ -1 \end{pmatrix}$ です。内積をとると
  $$\langle v_1, v_2 \rangle = 1 \cdot 1 + 1 \cdot (-1) = 0$$
  となり、**直交**しています。
- **$B = \begin{pmatrix} 2 & 1 \\ 0 & 1 \end{pmatrix}$（非対称：$B^\top \neq B$）**：上三角行列なので固有値は $\lambda_1 = 2, \lambda_2 = 1$ です。固有ベクトルは $v_1 = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$（$B - 2I = \begin{pmatrix} 0 & 1 \\ 0 & -1 \end{pmatrix}$）と $v_2 = \begin{pmatrix} 1 \\ -1 \end{pmatrix}$（$B - I = \begin{pmatrix} 1 & 1 \\ 0 & 0 \end{pmatrix}$）ですが、内積は
  $$\langle v_1, v_2 \rangle = 1 \cdot 1 + 0 \cdot (-1) = 1 \neq 0$$
  で、なす角は $45^\circ$ であり直交しません。

しかも一般の実行列には、回転行列 $\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$ のように実固有値をもたないものや、$\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ のように対角化すらできないものもあります。ところが **$A^\top = A$ というたった1つの対称条件を課すだけで**、固有値はすべて実数になり、必ず正規直交基底で対角化できるようになります。

### 3.2 斜めの楕円をまっすぐにする

次に、曲線の方程式
$$5x^2 - 4xy + 8y^2 = 36$$
を考えます。$-4xy$ の項（交差項）があるため、このままでは楕円なのか双曲線なのか、また長半径・短半径がいくつなのかが一見わかりません。

この左辺は実対称行列 $A = \begin{pmatrix} 5 & -2 \\ -2 & 8 \end{pmatrix}$ を使って
$$\begin{pmatrix} x & y \end{pmatrix} \begin{pmatrix} 5 & -2 \\ -2 & 8 \end{pmatrix} \begin{pmatrix} x \\ y \end{pmatrix} = 36$$
と書けます。$A$ の正規直交な固有ベクトル $q_1 = \frac{1}{\sqrt{5}}\begin{pmatrix} 2 \\ 1 \end{pmatrix}$（$\lambda_1 = 4$）と $q_2 = \frac{1}{\sqrt{5}}\begin{pmatrix} 1 \\ -2 \end{pmatrix}$（$\lambda_2 = 9$）を新しい座標軸 $(X, Y)$ にとると、方程式は
$$4X^2 + 9Y^2 = 36 \iff \frac{X^2}{9} + \frac{Y^2}{4} = 1$$
と標準形に変わり、**長半径 $3$、短半径 $2$ の楕円**であることが一目でわかります（詳しい計算は 5.3 節）。

## 4. 定義・基本概念

### 4.1 実対称行列・複素内積・エルミート行列

:::definition 実対称行列と直交対角化
$n$ 次実正方行列 $A \in M_n(\mathbb{R})$ が
$$A^\top = A \qquad (\text{すべての } i, j \text{ について } a_{ji} = a_{ij})$$
を満たすとき、$A$ を**実対称行列**（real symmetric matrix）という。

実正方行列 $A$ に対して、直交行列 $Q$（$Q^\top Q = I$）と実対角行列 $D$ が存在して
$$Q^\top A Q = D \qquad (\text{すなわち } Q^{-1} A Q = D)$$
となるとき、$A$ は**直交対角化可能**（orthogonally diagonalizable）であるという。
:::

実対称行列の固有値が実数であることを示すには、固有値が複素数である可能性をいったん許して $\mathbb{C}^n$ で計算する必要があります。そのために複素ベクトルの標準内積を定めます。

:::definition $\mathbb{C}^n$ の標準内積（複素内積）とエルミート行列
複素ベクトル $x = (x_1, \dots, x_n)^\top,\ y = (y_1, \dots, y_n)^\top \in \mathbb{C}^n$ に対し、**複素内積**を
$$\langle x, y \rangle := \sum_{i=1}^n x_i \overline{y_i} = x^\top \overline{y} = y^* x$$
と定める（ここで $\overline{y_i}$ は複素共役、$y^* = \overline{y}^\top$ は共役転置）。この内積は次の性質をもつ。

1. 第1変数について線形：$\langle \alpha x_1 + \beta x_2, y \rangle = \alpha \langle x_1, y \rangle + \beta \langle x_2, y \rangle$。
2. 第2変数について反線形（共役線形）：$\langle x, \alpha y_1 + \beta y_2 \rangle = \overline{\alpha} \langle x, y_1 \rangle + \overline{\beta} \langle x, y_2 \rangle$。
3. 正定値性：$x \neq 0 \implies \langle x, x \rangle = \sum_{i=1}^n |x_i|^2 > 0$。

また、複素正方行列 $A \in M_n(\mathbb{C})$ が $A^* := \overline{A}^\top = A$ を満たすとき、$A$ を**エルミート行列**（Hermitian matrix）という。実対称行列は実成分のエルミート行列にほかならない。
:::

> 記号の注意：物理学では第1変数に共役をとる流儀 $\langle x, y \rangle = \sum \overline{x_i} y_i$ もよく使われます。どちらの流儀でも $\lambda = \overline{\lambda}$ の結論はまったく同じですが、本テキストでは講義に合わせて**第2変数に共役をとる流儀** $\langle x, y \rangle = \sum x_i \overline{y_i}$ に統一します。

### 4.2 二次形式と対称行列への一意化

[▶ 後編 0:07 から見る](video:linear_algebra_12_2@0:07)

:::definition 二次形式（quadratic form）
$n$ 次実対称行列 $A = (a_{ij})$ に対し、$x = (x_1, \dots, x_n)^\top \in \mathbb{R}^n$ の関数
$$q(x) := x^\top A x = \sum_{i=1}^n \sum_{j=1}^n a_{ij} x_i x_j = \sum_{i=1}^n a_{ii} x_i^2 + 2 \sum_{1 \le i < j \le n} a_{ij} x_i x_j$$
を $A$ に付随する**二次形式**という。これは変数 $x_1, \dots, x_n$ の2次の同次多項式である。
:::

任意の正方行列 $M$ で $x^\top M x$ を作っても、スカラー（$1 \times 1$ 行列）は転置しても不変なので $(x^\top M x)^\top = x^\top M^\top x = x^\top M x$ が成り立ちます。したがって
$$x^\top M x = \frac{1}{2}\bigl(x^\top M x + x^\top M^\top x\bigr) = x^\top \left(\frac{M + M^\top}{2}\right) x$$
となり、$A = \frac{M + M^\top}{2}$ は必ず実対称行列（$A^\top = A$）になります。逆に、同じ二次形式 $q$ を与える実対称行列 $A$ はただ1つに決まります（証明は 6.3 節）。

特に2変数の二次形式 $ax^2 + 2bxy + cy^2$ は
$$q(x, y) = ax^2 + 2bxy + cy^2 = \begin{pmatrix} x & y \end{pmatrix} \begin{pmatrix} a & b \\ b & c \end{pmatrix} \begin{pmatrix} x \\ y \end{pmatrix}$$
と表されます。**$xy$ の係数の半分を非対角成分 $(1, 2)$ と $(2, 1)$ に均等に分け合う**のが実務上のコツです。たとえば $5x^2 - 4xy + 8y^2$ の対称行列は $\begin{pmatrix} 5 & -2 \\ -2 & 8 \end{pmatrix}$ です。

### 4.3 定値性と主小行列式

:::definition 二次形式・対称行列の定値性
実対称行列 $A \in M_n(\mathbb{R})$ および二次形式 $q(x) = x^\top A x$ について、次のように分類する。

- **正定値**（positive definite）：すべての $x \in \mathbb{R}^n \setminus \{0\}$ に対して $q(x) > 0$。
- **半正定値**（positive semidefinite）：すべての $x \in \mathbb{R}^n$ に対して $q(x) \ge 0$。
- **負定値**（negative definite）：すべての $x \in \mathbb{R}^n \setminus \{0\}$ に対して $q(x) < 0$。
- **半負定値**（negative semidefinite）：すべての $x \in \mathbb{R}^n$ に対して $q(x) \le 0$。
- **不定符号**（indefinite）：$q(x_+) > 0$ となる $x_+$ と $q(x_-) < 0$ となる $x_-$ の両方が存在する。
:::

また、行列の左上の部分行列の行列式を次のように呼びます。

:::definition 主小行列式（首座小行列式 / leading principal minor）
$n$ 次正方行列 $A$ の第 $1$ 行〜第 $k$ 行および第 $1$ 列〜第 $k$ 列を取り出して得られる $k \times k$ 小行列を $A_k$ とし、その行列式
$$\Delta_k := \det A_k \qquad (k = 1, 2, \dots, n)$$
を $A$ の**第 $k$ 主小行列式**（首座小行列式）という。特に $\Delta_1 = a_{11}$、$\Delta_n = \det A$ である。
:::

## 5. 定理・公式

### 5.1 実対称行列の基本性質と2つの定理

実対称行列のあらゆるよい性質は、次のたった1行の対称性から導かれます。[▶ 前編 0:31 から見る](video:linear_algebra_12_1@0:31)

:::theorem 基本性質（内積での移動）
実対称行列 $A \in M_n(\mathbb{R})$ に対し、任意の $x, y \in \mathbb{R}^n$（さらに任意の $x, y \in \mathbb{C}^n$ の複素内積）について
$$\langle Ax, y \rangle = \langle x, Ay \rangle$$
が成り立つ。すなわち、対称行列 $A$ は内積の左から右へそのまま移動できる。
:::

この1行から、ただちに次の2つの基本定理が得られます。

:::theorem 定理1（実対称行列の固有値の実数性）
[▶ 前編 0:50 から見る](video:linear_algebra_12_1@0:50)

実対称行列 $A \in M_n(\mathbb{R})$ の固有値はすべて**実数**である。同様に、エルミート行列（$A^* = A$）の固有値もすべて実数である。[▶ 前編 1:26 から見る](video:linear_algebra_12_1@1:26)
:::

:::theorem 定理2（異なる固有値の固有ベクトルの直交性）
[▶ 前編 1:33 から見る](video:linear_algebra_12_1@1:33)

実対称行列 $A \in M_n(\mathbb{R})$ の相異なる固有値 $\lambda \neq \mu$ に属する固有ベクトル $v, w \in \mathbb{R}^n$ は互いに**直交**する（$\langle v, w \rangle = 0$）。
:::

第10回の $A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$ で $(1, 1)^\top \perp (1, -1)^\top$ だったのは、$A$ が実対称行列であり、固有値 $\lambda = 3$ と $\lambda = 1$ が異なっていたからの必然だったのです。[▶ 前編 1:52 から見る](video:linear_algebra_12_1@1:52)

### 5.2 スペクトル定理と直交対角化の手順

いよいよ本章の主定理です。[▶ 前編 2:05 から見る](video:linear_algebra_12_1@2:05)

:::theorem スペクトル定理（実対称行列の直交対角化）
$n$ 次実正方行列 $A \in M_n(\mathbb{R})$ について、次は同値である。

1. $A$ は実対称行列である（$A^\top = A$）。
2. ある直交行列 $Q \in O(n)$ と実対角行列 $D = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$ が存在して
   $$Q^\top A Q = D \qquad (\text{すなわち } A = Q D Q^\top)$$
   が成り立つ。

言い換えると、$A$ が実対称行列であるとき、またそのときに限り、$A$ の固有ベクトルからなる $\mathbb{R}^n$ の**正規直交基底** $q_1, \dots, q_n$ が存在する。
:::

なお、$Q = (q_1 \; \cdots \; q_n)$ と列ベクトルで書くと、$A = Q D Q^\top$ は
$$A = \sum_{i=1}^n \lambda_i q_i q_i^\top$$
と展開できます（**スペクトル分解**）。各 $q_i q_i^\top$ は方向 $q_i$ への直交射影行列であり、対称行列の作用とは「互いに直交する $n$ 本の固有軸ごとに独立して $\lambda_i$ 倍すること」にほかなりません。

実際に直交対角化を行う手順は次の4段階です。[▶ 前編 3:18 から見る](video:linear_algebra_12_1@3:18)

1. **手順①**：特性多項式 $\chi_A(t) = \det(tI - A) = 0$ を解いて固有値をすべて求める（定理1よりすべて実数になる）。
2. **手順②**：各固有値 $\lambda$ について連立一次方程式 $(A - \lambda I)x = 0$ を解き、固有空間 $V(\lambda)$ の基底を求める（異なる固有空間どうしは定理2により自動的に直交する）。
3. **手順③**：重複固有値で $\dim V(\lambda) \ge 2$ となるときは、**その固有空間の中で**グラム＝シュミットの直交化法を適用して直交基底にする。
4. **手順④**：すべての基底ベクトルを長さ $1$ に正規化し、列として並べて直交行列 $Q = (q_1 \; \cdots \; q_n)$ を作る。すると $Q^\top A Q = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$ となる。

:::warning 重複固有値があるときの落とし穴
[▶ 前編 3:32 から見る](video:linear_algebra_12_1@3:32)

定理2が保証するのは「**異なる**固有値どうしの直交性」だけです。重複度 2 以上の固有値 $\lambda$ の固有空間 $V(\lambda)$ の中で、連立方程式の掃き出し法からそのまま選んだ基底 $u_1, u_2$ は、一般には直交しません（第9節 問1の $u_1 = (1, -1, 0)^\top,\ u_2 = (1, 0, -1)^\top$ は $\langle u_1, u_2 \rangle = 1 \neq 0$）。そのまま正規化して並べても $Q^\top Q \neq I$ となり直交行列にならないため、**同じ固有空間の中だけは必ずグラム＝シュミットで直交化**してください。
:::

:::example 具体例：$A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$ の直交対角化
[▶ 前編 3:39 から見る](video:linear_algebra_12_1@3:39)

1. **特性多項式**：
   $$\chi_A(t) = \det\begin{pmatrix} t-2 & -1 \\ -1 & t-2 \end{pmatrix} = (t-2)^2 - 1 = (t-3)(t-1) = 0 \implies \lambda_1 = 3,\ \lambda_2 = 1.$$
2. **固有ベクトルと正規化**：
   - $\lambda_1 = 3$：$A - 3I = \begin{pmatrix} -1 & 1 \\ 1 & -1 \end{pmatrix} \to \begin{pmatrix} 1 & -1 \\ 0 & 0 \end{pmatrix}$ より $v_1 = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$。$\|v_1\| = \sqrt{2}$ より $q_1 = \dfrac{1}{\sqrt{2}}\begin{pmatrix} 1 \\ 1 \end{pmatrix}$。
   - $\lambda_2 = 1$：$A - I = \begin{pmatrix} 1 & 1 \\ 1 & 1 \end{pmatrix} \to \begin{pmatrix} 1 & 1 \\ 0 & 0 \end{pmatrix}$ より $v_2 = \begin{pmatrix} 1 \\ -1 \end{pmatrix}$。$\|v_2\| = \sqrt{2}$ より $q_2 = \dfrac{1}{\sqrt{2}}\begin{pmatrix} 1 \\ -1 \end{pmatrix}$。
3. **直交行列 $Q$ と検算**：
   $$Q = \frac{1}{\sqrt{2}}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$$
   とおくと $Q^\top Q = I_2$ であり、逆行列を求める手間なしに $Q^{-1} = Q^\top$ を使って
   $$Q^\top A Q = \frac{1}{2}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}\begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix} = \frac{1}{2}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}\begin{pmatrix} 3 & 1 \\ 3 & -1 \end{pmatrix} = \begin{pmatrix} 3 & 0 \\ 0 & 1 \end{pmatrix}$$
   が得られます。
:::

### 5.3 主軸変換と2変数二次曲線の分類

スペクトル定理を二次形式 $q(x) = x^\top A x$ に適用すると、座標軸の回転（または鏡映）だけで交差項を完全に消去できます。[▶ 後編 0:34 から見る](video:linear_algebra_12_2@0:34)

:::theorem 主軸変換（principal axis theorem）
実対称行列 $A \in M_n(\mathbb{R})$ に対し、$Q^\top A Q = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$ となる直交行列 $Q$ をとる。座標変換
$$x = Q y \qquad (\text{すなわち } y = Q^\top x)$$
を施すと、二次形式 $q(x) = x^\top A x$ は交差項を含まない標準形
$$q(x) = (Qy)^\top A (Qy) = y^\top (Q^\top A Q) y = \lambda_1 y_1^2 + \lambda_2 y_2^2 + \cdots + \lambda_n y_n^2$$
に変換される。$Q$ は長さと角度を保つ（$\|x\| = \|y\|$、$\langle x, x' \rangle = \langle y, y' \rangle$）ため、図形の形や大きさは一切変わらない。[▶ 後編 0:49 から見る](video:linear_algebra_12_2@0:49)
:::

> 回転と鏡映の注意：直交行列 $Q$ の行列式は $\det Q = \pm 1$ です。$\det Q = +1$ なら純粋な回転、$\det Q = -1$ なら鏡映を含みます。もし $\det Q = -1$ になった場合でも、どれか1列（たとえば最後の列 $q_n$）の符号を反転して $-q_n$ に置き換えれば、正規直交固有基底のまま $\det Q = +1$（純粋な回転）にできます。

2変数の二次曲線 $q(x, y) = 1$ は、主軸変換後の標準形
$$\lambda_1 X^2 + \lambda_2 Y^2 = 1$$
を見れば、**固有値 $\lambda_1, \lambda_2$ の符号だけ**で即座に分類できます。[▶ 後編 1:45 から見る](video:linear_algebra_12_2@1:45)

:::theorem 2変数二次曲線 $q(x) = 1$ の分類
実対称行列 $A \in M_2(\mathbb{R})$ の固有値を $\lambda_1, \lambda_2 \in \mathbb{R}$ とするとき、曲線 $q(x) = x^\top A x = 1$ の形は次の4通りに分類される。

| 固有値の符号 | $\det A = \lambda_1 \lambda_2$ | 標準形 $\lambda_1 X^2 + \lambda_2 Y^2 = 1$ | 曲線の種類 |
|---|---|---|---|
| $\lambda_1 > 0$ かつ $\lambda_2 > 0$ | $> 0$ | $\dfrac{X^2}{1/\lambda_1} + \dfrac{Y^2}{1/\lambda_2} = 1$ | **楕円**（$\lambda_1 = \lambda_2$ なら円） |
| $\lambda_1$ と $\lambda_2$ が異符号 | $< 0$ | $\lambda_1 X^2 - |\lambda_2| Y^2 = 1$ など | **双曲線** |
| 一方が $0$、他方が正 | $= 0$ | $\lambda_1 X^2 = 1 \iff X = \pm\dfrac{1}{\sqrt{\lambda_1}}$ | **平行2直線**（退化） |
| $\lambda_1 \le 0$ かつ $\lambda_2 \le 0$ | $\ge 0$ | 左辺 $\le 0 \neq 1$ | **空集合**（実点なし） |
:::

:::example 主例：$5x^2 - 4xy + 8y^2 = 36$ の主軸変換と検算
[▶ 後編 0:59 から見る](video:linear_algebra_12_2@0:59)

1. **対称行列の表示**：$xy$ の係数 $-4$ を半分に分けて $A = \begin{pmatrix} 5 & -2 \\ -2 & 8 \end{pmatrix}$ とおく。
2. **固有値**：
   $$\chi_A(t) = \det\begin{pmatrix} t-5 & 2 \\ 2 & t-8 \end{pmatrix} = (t-5)(t-8) - 4 = t^2 - 13t + 36 = (t-4)(t-9) = 0$$
   よって $\lambda_1 = 4,\ \lambda_2 = 9$。
3. **正規直交固有ベクトル**：
   - $\lambda_1 = 4$：$A - 4I = \begin{pmatrix} 1 & -2 \\ -2 & 4 \end{pmatrix} \to \begin{pmatrix} 1 & -2 \\ 0 & 0 \end{pmatrix}$ より $v_1 = \begin{pmatrix} 2 \\ 1 \end{pmatrix}$。正規化して $q_1 = \dfrac{1}{\sqrt{5}}\begin{pmatrix} 2 \\ 1 \end{pmatrix}$。
   - $\lambda_2 = 9$：$A - 9I = \begin{pmatrix} -4 & -2 \\ -2 & -1 \end{pmatrix} \to \begin{pmatrix} 1 & 1/2 \\ 0 & 0 \end{pmatrix}$ より $v_2 = \begin{pmatrix} 1 \\ -2 \end{pmatrix}$。正規化して $q_2 = \dfrac{1}{\sqrt{5}}\begin{pmatrix} 1 \\ -2 \end{pmatrix}$。
4. **主軸変換**：$Q = (q_1 \; q_2) = \dfrac{1}{\sqrt{5}}\begin{pmatrix} 2 & 1 \\ 1 & -2 \end{pmatrix}$ で $\begin{pmatrix} x \\ y \end{pmatrix} = Q\begin{pmatrix} X \\ Y \end{pmatrix} = X q_1 + Y q_2$ とおくと、$Q^\top A Q = \operatorname{diag}(4, 9)$ なので
   $$4X^2 + 9Y^2 = 36 \iff \frac{X^2}{9} + \frac{Y^2}{4} = 1.$$
   したがって、**長半径 $3$ が $q_1 = \frac{1}{\sqrt{5}}(2, 1)^\top$ 方向、短半径 $2$ が $q_2 = \frac{1}{\sqrt{5}}(1, -2)^\top$ 方向の楕円**である。（なお $\det Q = -1$ だが、$q_2' = -q_2 = \frac{1}{\sqrt{5}}(-1, 2)^\top$ を選べば $\det Q_{\text{rot}} = +1$ となり、反時計回りに $\theta = \arctan\frac{1}{2} \approx 26.57^\circ$ 回転させる純粋な回転変換になる。）
5. **楕円上の頂点の検算**：[▶ 後編 1:31 から見る](video:linear_algebra_12_2@1:31)
   - 長半径 $3$ の先端 $(X, Y) = (3, 0)$ は元の座標で $3q_1 = \left(\dfrac{6}{\sqrt{5}}, \dfrac{3}{\sqrt{5}}\right)^\top$。元の左辺へ代入すると
     $$5\left(\frac{36}{5}\right) - 4\left(\frac{18}{5}\right) + 8\left(\frac{9}{5}\right) = \frac{180 - 72 + 72}{5} = \frac{180}{5} = 36.$$
   - 短半径 $2$ の先端 $(X, Y) = (0, 2)$ は元の座標で $2q_2 = \left(\dfrac{2}{\sqrt{5}}, -\dfrac{4}{\sqrt{5}}\right)^\top$。代入すると
     $$5\left(\frac{4}{5}\right) - 4\left(-\frac{8}{5}\right) + 8\left(\frac{16}{5}\right) = \frac{20 + 32 + 128}{5} = \frac{180}{5} = 36.$$
   どちらも正確に $36$ に一致する。
:::

### 5.4 正定値性の特徴づけとシルヴェスターの判定法

[▶ 後編 2:02 から見る](video:linear_algebra_12_2@2:02)

:::theorem 正定値性の判定定理とシルヴェスターの判定法
実対称行列 $A \in M_n(\mathbb{R})$ に対し、次の条件はすべて同値である。

1. $A$ は**正定値**である（すべての $x \neq 0$ で $x^\top A x > 0$）。
2. $A$ の**すべての固有値が正**である（$\lambda_1, \dots, \lambda_n > 0$）。
3. （**シルヴェスターの判定法**、一般の $n$ の証明は省略）[▶ 後編 2:15 から見る](video:linear_algebra_12_2@2:15) $A$ のすべての主小行列式が正である：
   $$\Delta_1 > 0,\quad \Delta_2 > 0,\quad \dots,\quad \Delta_n = \det A > 0.$$

特に 2×2 実対称行列 $A = \begin{pmatrix} a & b \\ b & c \end{pmatrix}$ では
$$A \text{ が正定値} \iff a > 0 \text{ かつ } \det A = ac - b^2 > 0.$$
:::

なお、固有値をすべて求めずに左上から行列式を順に計算するだけで正定値性を判定できるのがシルヴェスターの判定法の大きな利点です。同様に、**負定値**（すべての固有値 $< 0$）は $-A$ が正定値であることと同値なので、$(-1)^k \Delta_k > 0$（すなわち $\Delta_1 < 0,\ \Delta_2 > 0,\ \Delta_3 < 0, \dots$ と符号が交互になること）で判定できます。

:::warning 正定値判定での典型的な誤解
1. **「対角成分がすべて正」だけでは不十分**：たとえば $\begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}$ は対角成分がすべて $1 > 0$ ですが、$\Delta_2 = \det A = -3 < 0$ で不定符号です（固有値は $3, -1$）。
2. **「$\det A > 0$」だけでも不十分**：たとえば $\begin{pmatrix} -1 & 0 \\ 0 & -2 \end{pmatrix}$ は $\det A = 2 > 0$ ですが、$\Delta_1 = -1 < 0$ で負定値です。
3. **「半正定値」にシルヴェスターの判定法をそのまま適用できない**：$\Delta_k \ge 0$（すべての主小行列式 $\ge 0$）であっても半正定値とは限りません。反例として $\begin{pmatrix} 0 & 0 \\ 0 & -1 \end{pmatrix}$ は $\Delta_1 = 0 \ge 0,\ \Delta_2 = 0 \ge 0$ ですが、$q(0, 1) = -1 < 0$ で半負定値です。
:::

## 6. 導出・証明

講義で扱う証明をすべて省略せずに記述します。

### 6.1 基本性質と定理1・定理2の証明

:::proof 基本性質 $\langle Ax, y \rangle = \langle x, Ay \rangle$
実ベクトル $x, y \in \mathbb{R}^n$ と実対称行列 $A$（$A^\top = A$）に対し、積の転置法則 $(Ax)^\top = x^\top A^\top$ を用いると
$$\langle Ax, y \rangle = (Ax)^\top y = x^\top A^\top y = x^\top A y = x^\top (Ay) = \langle x, Ay \rangle.$$

複素ベクトル $x, y \in \mathbb{C}^n$ の複素内積でも、$A$ の成分が実数（$\overline{A} = A$）かつ $A^\top = A$ であることから
$$\langle Ax, y \rangle = (Ax)^\top \overline{y} = x^\top A^\top \overline{y} = x^\top \overline{A}\,\overline{y} = x^\top \overline{Ay} = \langle x, Ay \rangle$$
が同様に成り立つ。なおエルミート行列 $A^* = \overline{A}^\top = A$ でも $\langle Ax, y \rangle = y^* (Ax) = (A^* y)^* x = (Ay)^* x = \langle x, Ay \rangle$ となる。∎
:::

:::proof 定理1（実対称行列の固有値はすべて実数）
[▶ 前編 1:03 から見る](video:linear_algebra_12_1@1:03)

$\lambda \in \mathbb{C}$ を実対称行列 $A$ の固有値とし、対応する固有ベクトル $v \in \mathbb{C}^n$（$v \neq 0$）をとる（$Av = \lambda v$）。複素内積において基本性質と第1変数の線形性・第2変数の反線形性を使うと、
$$\lambda \langle v, v \rangle = \langle \lambda v, v \rangle = \langle Av, v \rangle = \langle v, Av \rangle = \langle v, \lambda v \rangle = \overline{\lambda} \langle v, v \rangle.$$
ここで $v \neq 0$ より $\langle v, v \rangle = \sum_{i=1}^n |v_i|^2 > 0$ であるから、両辺を $\langle v, v \rangle$ で割って
$$\lambda = \overline{\lambda}.$$
複素共役が自分自身に等しい数は実数に限るため、$\lambda \in \mathbb{R}$ である。エルミート行列 $A^* = A$ でも $\langle Av, v \rangle = \langle v, Av \rangle$ がそのまま成り立つので証明は同一である。∎
:::

:::proof 定理2（異なる固有値の固有ベクトルは直交する）
実対称行列 $A$ の固有値 $\lambda \neq \mu$（定理1よりともに実数）に対し、$Av = \lambda v,\ Aw = \mu w$（$v, w \in \mathbb{R}^n$）とする。基本性質より
$$\lambda \langle v, w \rangle = \langle Av, w \rangle = \langle v, Aw \rangle = \mu \langle v, w \rangle.$$
移項して
$$(\lambda - \mu)\langle v, w \rangle = 0.$$
$\lambda \neq \mu$ すなわち $\lambda - \mu \neq 0$ より、$\langle v, w \rangle = 0$（$v \perp w$）である。∎
:::

### 6.2 スペクトル定理の証明（次数 $n$ に関する帰納法）と逆

:::proof ステップ1：帰納法の前半（ブロック対角化）
行列の次数 $n$ に関する数学的帰納法で示す。

- **$n = 1$ のとき**：$A = (a)$ はすでに 1×1 対角行列であり、$Q = (1)$ は直交行列で $Q^\top A Q = A$ となるから自明に成り立つ。
- **帰納法の仮定**：$n - 1$ 次のすべての実対称行列についてスペクトル定理が成り立つと仮定する（$n \ge 2$）。

$n$ 次実対称行列 $A$ を任意にとる。まず、$A$ が**実数成分の単位固有ベクトル** $q_1 \in \mathbb{R}^n$ をもつことを丁寧に確かめる。[▶ 前編 2:12 から見る](video:linear_algebra_12_1@2:12)

1. 特性多項式 $\chi_A(t) = \det(tI - A)$ は $n$ 次多項式なので、代数学の基本定理より $\mathbb{C}$ 上に少なくとも1つの根 $\lambda_1$ をもつ。
2. 定理1より、この固有値は実数である（$\lambda_1 \in \mathbb{R}$）。
3. したがって $A - \lambda_1 I$ は実正方行列であり $\det(A - \lambda_1 I) = 0$（非正則）なので、同次連立一次方程式 $(A - \lambda_1 I)x = 0$ は $\mathbb{R}^n$ に非零解 $v \neq 0$ をもつ。これを長さで割って $q_1 := v / \|v\| \in \mathbb{R}^n$（$\|q_1\| = 1,\ Aq_1 = \lambda_1 q_1$）とおく。

次に、$q_1$ を含む $\mathbb{R}^n$ の基底を作り、第11回で学んだグラム＝シュミットの直交化法を適用して、$q_1$ を先頭とする $\mathbb{R}^n$ の正規直交基底 $q_1, q_2, \dots, q_n$ に延長する。これらを列に並べた行列
$$Q_1 := \begin{pmatrix} q_1 & q_2 & \cdots & q_n \end{pmatrix}$$
は直交行列（$Q_1^\top Q_1 = I_n$）である。[▶ 前編 2:28 から見る](video:linear_algebra_12_1@2:28)

ここで $Q_1^\top A Q_1$ の第1列を計算する。$AQ_1$ の第1列は $Aq_1 = \lambda_1 q_1$ だから、$Q_1^\top A Q_1$ の第 $(i, 1)$ 成分は
$$q_i^\top (A q_1) = \lambda_1 q_i^\top q_1 = \lambda_1 \langle q_i, q_1 \rangle = \begin{cases} \lambda_1 & (i = 1), \\ 0 & (i = 2, \dots, n). \end{cases}$$
すなわち第1列は $\lambda_1 e_1 = (\lambda_1, 0, \dots, 0)^\top$ である。さらに $Q_1^\top A Q_1$ 自体が実対称行列であることを確かめると
$$(Q_1^\top A Q_1)^\top = Q_1^\top A^\top (Q_1^\top)^\top = Q_1^\top A Q_1.$$
対称行列なので第1行も第1列と同じ $(\lambda_1, 0, \dots, 0)$ となり、右下の $(n-1) \times (n-1)$ ブロック $A'$ も実対称行列（$A'^\top = A'$）になる：
$$Q_1^\top A Q_1 = \begin{pmatrix} \lambda_1 & 0 \\ 0 & A' \end{pmatrix}.$$
:::

:::proof ステップ2：帰納法の後半と逆の証明
[▶ 前編 2:53 から見る](video:linear_algebra_12_1@2:53)

$(n-1)$ 次実対称行列 $A'$ に対して帰納法の仮定を適用すると、ある $(n-1)$ 次直交行列 $Q'$ と $(n-1)$ 次実対角行列 $D'$ が存在して $Q'^\top A' Q' = D'$ となる。そこでブロック対角行列
$$Q_2 := \begin{pmatrix} 1 & 0 \\ 0 & Q' \end{pmatrix}$$
とおくと、$Q_2^\top Q_2 = \begin{pmatrix} 1 & 0 \\ 0 & Q'^\top Q' \end{pmatrix} = I_n$ より $Q_2$ は直交行列である。積 $Q := Q_1 Q_2$ も直交行列であり（$Q^\top Q = Q_2^\top Q_1^\top Q_1 Q_2 = Q_2^\top I_n Q_2 = I_n$）、
$$Q^\top A Q = Q_2^\top (Q_1^\top A Q_1) Q_2 = \begin{pmatrix} 1 & 0 \\ 0 & Q'^\top \end{pmatrix} \begin{pmatrix} \lambda_1 & 0 \\ 0 & A' \end{pmatrix} \begin{pmatrix} 1 & 0 \\ 0 & Q' \end{pmatrix} = \begin{pmatrix} \lambda_1 & 0 \\ 0 & Q'^\top A' Q' \end{pmatrix} = \begin{pmatrix} \lambda_1 & 0 \\ 0 & D' \end{pmatrix}$$
となって対角行列が得られる。よってすべての自然数 $n$ についてスペクトル定理が成り立つ。

**逆の証明**：[▶ 前編 3:06 から見る](video:linear_algebra_12_1@3:06) 実正方行列 $A$ が直交行列 $Q$ と実対角行列 $D$ で $Q^\top A Q = D$ と対角化できるとする。左から $Q$、右から $Q^\top$ を掛けると（$Q Q^\top = I$ より）$A = Q D Q^\top$。両辺の転置をとると、対角行列は $D^\top = D$ を満たすので
$$A^\top = (Q D Q^\top)^\top = (Q^\top)^\top D^\top Q^\top = Q D Q^\top = A.$$
よって $A$ は実対称行列である。∎
:::

### 6.3 二次形式の一意化・正定値性・2×2 判定法の証明

:::proof 二次形式に対応する実対称行列の一意性
2つの実対称行列 $A = (a_{ij}),\ B = (b_{ij})$ がすべての $x \in \mathbb{R}^n$ で $x^\top A x = x^\top B x$ を満たすとする。$C := A - B$（実対称）とおくと、すべての $x$ で $x^\top C x = 0$。

- 標準基底 $x = e_i$ を代入すると $c_{ii} = e_i^\top C e_i = 0$。
- $i \neq j$ に対し $x = e_i + e_j$ を代入すると
  $$0 = (e_i + e_j)^\top C (e_i + e_j) = c_{ii} + c_{ij} + c_{ji} + c_{jj} = 2 c_{ij}$$
  （$C^\top = C$ より $c_{ji} = c_{ij}$）。よって $c_{ij} = 0$。

したがって $C = O$、すなわち $A = B$ である。∎
:::

:::proof 正定値 $\iff$ すべての固有値が正
実対称行列 $A$ に対しスペクトル定理で $Q^\top A Q = D = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$ とする。$Q = (q_1 \; \cdots \; q_n)$ の各列 $q_i$ は単位固有ベクトル（$q_i \neq 0$）である。

- **（$\implies$）**：$A$ が正定値なら、各 $i = 1, \dots, n$ について
  $$\lambda_i = \lambda_i \langle q_i, q_i \rangle = q_i^\top (\lambda_i q_i) = q_i^\top A q_i = q(q_i) > 0.$$
- **（$\Longleftarrow$）**：すべての $\lambda_i > 0$ とする。任意の $x \neq 0$ に対し $y = Q^\top x$ とおくと、$Q$ は正則（直交）なので $y \neq 0$（実際 $\|y\| = \|x\| > 0$）。主軸変換より
  $$q(x) = \lambda_1 y_1^2 + \lambda_2 y_2^2 + \cdots + \lambda_n y_n^2.$$
  $y \neq 0$ より少なくとも1つの $y_k^2 > 0$ であり、すべての $\lambda_i > 0$ だから $q(x) > 0$ である。

さらに最小固有値 $\lambda_{\min} = \min_i \lambda_i$ と最大固有値 $\lambda_{\max} = \max_i \lambda_i$ を用いると、すべての $x \in \mathbb{R}^n$ で
$$\lambda_{\min} \|x\|^2 \le q(x) \le \lambda_{\max} \|x\|^2$$
が成り立つ（$\|y\|^2 = \sum y_i^2 = \|x\|^2$ より即座に従う）。∎
:::

:::proof 2×2 実対称行列の正定値判定（$a > 0$ かつ $\det A > 0$）
$A = \begin{pmatrix} a & b \\ b & c \end{pmatrix}$ の固有値を $\lambda_1, \lambda_2 \in \mathbb{R}$ とすると、$\lambda_1 \lambda_2 = \det A = ac - b^2$、$\lambda_1 + \lambda_2 = \operatorname{tr} A = a + c$ である。

- **（$\implies$）**：$A$ が正定値ならば、$e_1 = (1, 0)^\top \neq 0$ を代入して $a = e_1^\top A e_1 = q(e_1) > 0$。また前の証明より $\lambda_1 > 0, \lambda_2 > 0$ なので $\det A = \lambda_1 \lambda_2 > 0$。
- **（$\Longleftarrow$）**：$a > 0$ かつ $\det A = ac - b^2 > 0$ と仮定する。まず $\lambda_1 \lambda_2 = \det A > 0$ より $\lambda_1, \lambda_2$ は同符号（ともに正、またはともに負）である。一方、$ac > b^2 \ge 0$ かつ $a > 0$ より $c > 0$ であるから、
  $$\lambda_1 + \lambda_2 = a + c > 0.$$
  同符号の2数の和が正なので、$\lambda_1 > 0$ かつ $\lambda_2 > 0$ である。よって $A$ は正定値である。∎
:::

## 7. 図解・グラフ

:::figure{src="figures/symmetric_vs_nonsymmetric.svg" alt="実対称行列 A=[[2,1],[1,2]] と非対称行列 B=[[2,1],[0,1]] による単位円の像と固有ベクトルの比較図。左の対称行列では固有ベクトルが直交し楕円の主軸と一致するが、右の非対称行列では45度で交わる。"}
**図1** 実対称行列 $A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$（左）と非対称行列 $B = \begin{pmatrix} 2 & 1 \\ 0 & 1 \end{pmatrix}$（右）の比較。対称行列では異なる固有値の固有ベクトル $q_1, q_2$ が直交し、単位円の像（楕円）の主軸とぴったり一致します（定理2）。非対称行列では固有ベクトル $v_1, v_2$ が $45^\circ$ で交わり直交しません。
:::

:::figure{src="figures/principal_axes_ellipse.svg" alt="左は元の (x, y) 平面における斜めの楕円 5x^2 - 4xy + 8y^2 = 36 と直交する主軸 q1, q2 および頂点、右は主軸変換 x = Qy 後の標準楕円 X^2/9 + Y^2/4 = 1。"}
**図2** 主例 $5x^2 - 4xy + 8y^2 = 36$ の主軸変換。左の斜めの楕円は、単位固有ベクトル $q_1 = \frac{1}{\sqrt{5}}(2, 1)^\top$（$\lambda_1 = 4$）と $q_2 = \frac{1}{\sqrt{5}}(1, -2)^\top$（$\lambda_2 = 9$）を新座標軸 $(X, Y)$ にとる直交変換 $x = Qy$ によって、形や大きさを一切変えずに右の標準楕円 $\frac{X^2}{9} + \frac{Y^2}{4} = 1$ へ移ります。[▶ 後編 1:31 から見る](video:linear_algebra_12_2@1:31)
:::

:::figure{src="figures/conic_classification.svg" alt="2変数二次曲線 q(x, y) = 1 の4分類を示す等高線図。固有値が両方正なら楕円、異符号なら双曲線、一方0で他方正なら平行2直線、両方0以下なら空集合。"}
**図3** 2変数二次曲線 $q(x, y) = 1$ の4分類（5.3 節）。(1) $2x^2+2xy+2y^2=1$（楕円）、(2) $x^2+4xy+y^2=1$（双曲線、第9節 問3）、(3) $(x+y)^2=1$（平行2直線）、(4) $-x^2-2y^2=1$（左辺 $\le 0$ のため実点なし・空集合）。
:::

:::figure{src="figures/positive_definite_surfaces.svg" alt="2変数二次形式 z = q(x, y) の3次元曲面を、正定値（下に凸の椀型）、不定符号（鞍型）、負定値（上に凸の山型）の3種類並べて示した図。"}
**図4** 二次形式 $z = q(x, y)$ の曲面と定値性。左：正定値 $q_1 = 2x^2+2xy+2y^2$（原点で最小、椀型）。中央：不定符号 $q_2 = x^2+4xy+y^2$（原点で鞍点。赤の曲線は固有値 $3$ の主軸 $(1,1)^	op$ 方向の断面 $3s^2$ で上がり、青の曲線は固有値 $-1$ の主軸 $(1,-1)^	op$ 方向の断面 $-s^2$ で下がる。点 $(1, -1)$ で $q_2 = -2 < 0$）。右：負定値 $-q_1$（原点で最大、山型）。多変数関数のヘッセ行列による極値判定（8.1 節）にそのまま対応します。
:::

## 8. 応用例

### 8.1 多変数テイラー展開と極値判定（ヘッセ行列）

大学微分積分で学んだ [多変数テイラー展開とヘッセ行列](text:calc_08_chain_rule_taylor) および [極値判定（ヘッセ行列とラグランジュの未定乗数法）](text:calc_09_extrema_lagrange) は、本章の二次形式と正定値性の最も直接的な応用です。

$C^2$ 級の多変数関数 $f\colon \mathbb{R}^n \to \mathbb{R}$ が点 $a$ で停留点（$\nabla f(a) = 0$）になるとき、2次のテイラー展開は
$$f(a + h) - f(a) = \frac{1}{2} h^\top H(a) h + o(\|h\|^2)$$
となります。シュワルツの定理により混合2階偏導関数の順序が交換できるため、**ヘッセ行列 $H(a)$ は必ず実対称行列**です。したがってスペクトル定理と定値性の理論がそのまま適用できます。

- $H(a)$ が**正定値**（すべての固有値 $> 0$、シルヴェスターの判定法 $\Delta_k > 0$）：6.3 節の不等式 $h^\top H(a) h \ge \lambda_{\min} \|h\|^2 > 0$ より、十分小さな $h \neq 0$ で $f(a+h) > f(a)$ となり**極小**。
- $H(a)$ が**負定値**（すべての固有値 $< 0$）：十分小さな $h \neq 0$ で $f(a+h) < f(a)$ となり**極大**。
- $H(a)$ が**不定符号**（正と負の固有値あり）：正の固有ベクトル方向では増加、負の固有ベクトル方向では減少するため**鞍点**。

:::example ヘッセ行列の定値性による極値判定（2変数）
大学微分積分 第09回の例 $g(x, y) = x^3 - 3xy + y^3$ を考えます。$\nabla g = (3x^2 - 3y,\ -3x + 3y^2) = 0$ を解くと停留点は $(0, 0)$ と $(1, 1)$ です。ヘッセ行列は
$$H(x, y) = \begin{pmatrix} 6x & -3 \\ -3 & 6y \end{pmatrix}.$$

- **点 $(0, 0)$**：$H(0, 0) = \begin{pmatrix} 0 & -3 \\ -3 & 0 \end{pmatrix}$ は $\det H = -9 < 0$（固有値 $3, -3$）より**不定符号** $\implies$ **鞍点**。
- **点 $(1, 1)$**：$H(1, 1) = \begin{pmatrix} 6 & -3 \\ -3 & 6 \end{pmatrix}$ は $\Delta_1 = 6 > 0$ かつ $\Delta_2 = \det H = 36 - 9 = 27 > 0$（固有値 $9, 3 > 0$）より**正定値** $\implies$ **極小**（極小値 $g(1, 1) = -1$）。
:::

### 8.2 一般の内積と正定値行列

第11回（[内積空間と直交化・最小二乗法](node:inner_product_orthogonal)）で学んだ内積の公理（双線形性・対称性・正定値性）を $\mathbb{R}^n$ 上で書き下すと、任意の正定値実対称行列 $A$ に対して
$$\langle x, y \rangle_A := x^\top A y$$
は $\mathbb{R}^n$ 上の一般の内積を定めます（逆に $\mathbb{R}^n$ のすべての内積はこの形で一意に表されます）。統計学のマハラノビス距離や、データ解析・機械学習での重み付き最小二乗法は、この正定値行列による内積に基づいています。

### 8.3 さらなる発展：SVD・ジョルダン標準形・関数空間の線型代数

[▶ 後編 4:08 から見る](video:linear_algebra_12_2@4:08)

本章のスペクトル定理は、大学数学・データ科学・物理学のさらに先の世界へ直結する出発点でもあります。

1. **特異値分解（SVD）**：長方形（$m \times n$）を含む**任意の実行列** $M$ は、直交行列 $U \in O(m),\ V \in O(n)$ と非負の対角成分（特異値 $\sigma_1 \ge \sigma_2 \ge \cdots \ge 0$）をもつ $m \times n$ 行列 $\Sigma$ を用いて
   $$M = U \Sigma V^\top$$
   と分解できます。この分解の土台は、$M^\top M$ が $n \times n$ 実対称行列であり、しかも任意の $x$ で $x^\top (M^\top M) x = \|Mx\|^2 \ge 0$（半正定値）となるため、スペクトル定理で必ず直交対角化でき固有値がすべて $\sigma_i^2 \ge 0$ になることです（第9節 問6参照）。主成分分析（PCA）や低ランク近似・画像圧縮の心臓部です。
   - 小例：$M = \begin{pmatrix} 1 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}$ に対し $M^\top M = \begin{pmatrix} 1 & 1 & 0 \\ 1 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}$ は対称で固有値は $2, 1, 0 \ge 0$、特異値は $\sigma_1 = \sqrt{2},\ \sigma_2 = 1$ です。$U = I_2,\ \Sigma = \begin{pmatrix} \sqrt{2} & 0 & 0 \\ 0 & 1 & 0 \end{pmatrix},\ V = \begin{pmatrix} 1/\sqrt{2} & 0 & 1/\sqrt{2} \\ 1/\sqrt{2} & 0 & -1/\sqrt{2} \\ 0 & 1 & 0 \end{pmatrix}$ とおくと $M = U\Sigma V^\top$ が成り立ちます。
2. **ジョルダン標準形**：第10回で扱った $J = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ のように対角化できない非対称行列も、複素数体 $\mathbb{C}$ 上で適切な基底をとれば、対角成分に固有値、そのすぐ上に $1$ または $0$ が並ぶブロック三角行列（ジョルダン標準形）へ必ず整理できます。
3. **関数空間の線型代数（無限次元）**：三角関数系 $\{1, \cos nx, \sin nx\}$ が積分内積について直交する[フーリエ解析](node:fourier_analysis)や、物理量を表すエルミート作用素の固有値が観測される実数値（エネルギー準位）を与える量子力学（[束縛状態とエネルギー準位](node:bound_states)）は、スペクトル定理を無限次元の内積空間（ヒルベルト空間）へ広げた理論です。

### 8.4 Python（sympy）で確かめる

:::code{lang="python" title="Python（sympy）で直交対角化・主軸変換・主小行列式を確かめる"}
```python
import sympy as sp

# 主例：5x^2 - 4xy + 8y^2 = 36 の対称行列
A = sp.Matrix([[5, -2], [-2, 8]])
print("固有値:", A.eigenvals())  # {4: 1, 9: 1}

q1 = sp.Matrix([2, 1]) / sp.sqrt(5)
q2 = sp.Matrix([1, -2]) / sp.sqrt(5)
Q = sp.Matrix.hstack(q1, q2)
print("Q^T Q =", sp.simplify(Q.T * Q))      # Matrix([[1, 0], [0, 1]])
print("Q^T A Q =", sp.simplify(Q.T * A * Q))  # Matrix([[4, 0], [0, 9]])

# シルヴェスターの主小行列式（確認問題1の 3x3 行列）
B = sp.Matrix([[2, 1, 1], [1, 2, 1], [1, 1, 2]])
minors = [B[:k, :k].det() for k in range(1, 4)]
print("主小行列式:", minors)  # [2, 3, 4] -> すべて正なので正定値
```
:::

## 9. 演習問題と解答

まず自力で解いてから、「解答を見る」を開いて確認してください。問1〜問3 は講義の確認問題です（[▶ 後編 2:28 から見る](video:linear_algebra_12_2@2:28)）。

:::exercise{id="q1"} 問1（講義の確認問題1：3×3 実対称行列の直交対角化）
次の実対称行列 $A$ を直交行列 $Q$ で対角化せよ（$Q^\top A Q = D$ となる直交行列 $Q$ と対角行列 $D$ を求めよ）。
$$A = \begin{pmatrix} 2 & 1 & 1 \\ 1 & 2 & 1 \\ 1 & 1 & 2 \end{pmatrix}$$

:::solution
[▶ 後編 3:03 から見る](video:linear_algebra_12_2@3:03)

1. **特性多項式と固有値**：第2行と第3行を第1行に加えると $(t-4)$ がくくり出せる。
   $$\chi_A(t) = \det\begin{pmatrix} t-2 & -1 & -1 \\ -1 & t-2 & -1 \\ -1 & -1 & t-2 \end{pmatrix} = (t-4)\det\begin{pmatrix} 1 & 1 & 1 \\ -1 & t-2 & -1 \\ -1 & -1 & t-2 \end{pmatrix} = (t-4)\det\begin{pmatrix} 1 & 1 & 1 \\ 0 & t-1 & 0 \\ 0 & 0 & t-1 \end{pmatrix} = (t-4)(t-1)^2.$$
   よって固有値は $\lambda = 4$（重複度 $1$）と $\lambda = 1$（重複度 $2$）。

2. **$\lambda = 4$ の単位固有ベクトル**：
   $$A - 4I = \begin{pmatrix} -2 & 1 & 1 \\ 1 & -2 & 1 \\ 1 & 1 & -2 \end{pmatrix} \to \begin{pmatrix} 1 & 0 & -1 \\ 0 & 1 & -1 \\ 0 & 0 & 0 \end{pmatrix}$$
   より固有ベクトルは $(1, 1, 1)^\top$。正規化して
   $$q_1 = \frac{1}{\sqrt{3}}\begin{pmatrix} 1 \\ 1 \\ 1 \end{pmatrix}.$$

3. **$\lambda = 1$ の固有空間とグラム＝シュミット直交化**：
   $$A - I = \begin{pmatrix} 1 & 1 & 1 \\ 1 & 1 & 1 \\ 1 & 1 & 1 \end{pmatrix} \to \begin{pmatrix} 1 & 1 & 1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}$$
   より固有空間は平面 $x + y + z = 0$。基底として $u_1 = (1, -1, 0)^\top,\ u_2 = (1, 0, -1)^\top$ をとる。$\langle u_1, u_2 \rangle = 1 \neq 0$ なのでグラム＝シュミットを行う。
   - $w_1 = u_1 = (1, -1, 0)^\top$、$\|w_1\| = \sqrt{2}$ より
     $$q_2 = \frac{1}{\sqrt{2}}\begin{pmatrix} 1 \\ -1 \\ 0 \end{pmatrix}.$$
   - $w_2 = u_2 - \dfrac{\langle u_2, w_1 \rangle}{\|w_1\|^2} w_1 = \begin{pmatrix} 1 \\ 0 \\ -1 \end{pmatrix} - \dfrac{1}{2}\begin{pmatrix} 1 \\ -1 \\ 0 \end{pmatrix} = \begin{pmatrix} 1/2 \\ 1/2 \\ -1 \end{pmatrix} = \dfrac{1}{2}\begin{pmatrix} 1 \\ 1 \\ -2 \end{pmatrix}$。$\|w_2\| = \dfrac{\sqrt{6}}{2}$ より
     $$q_3 = \frac{1}{\sqrt{6}}\begin{pmatrix} 1 \\ 1 \\ -2 \end{pmatrix}.$$

   定理2により $q_2, q_3$ は自動的に $q_1$ とも直交している（実際 $\langle q_1, q_2 \rangle = \langle q_1, q_3 \rangle = \langle q_2, q_3 \rangle = 0$）。

4. **答え**：
   $$Q = \begin{pmatrix} 1/\sqrt{3} & 1/\sqrt{2} & 1/\sqrt{6} \\ 1/\sqrt{3} & -1/\sqrt{2} & 1/\sqrt{6} \\ 1/\sqrt{3} & 0 & -2/\sqrt{6} \end{pmatrix}, \qquad Q^\top A Q = \begin{pmatrix} 4 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}.$$
:::
:::

:::exercise{id="q2"} 問2（講義の確認問題2：二次形式の正定値性の判定）
次の2つの二次形式が正定値かどうか判定せよ。
$$q_1(x, y) = 2x^2 + 2xy + 2y^2, \qquad q_2(x, y) = x^2 + 4xy + y^2.$$

:::solution
[▶ 後編 3:39 から見る](video:linear_algebra_12_2@3:39)

- **$q_1(x, y) = 2x^2 + 2xy + 2y^2$**：対応する実対称行列は $A_1 = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$。
  - 方法1（固有値）：固有値は $\lambda = 3, 1$ でともに正 $\implies$ **正定値**。
  - 方法2（2×2 判定法）：$a = 2 > 0$ かつ $\det A_1 = 2 \cdot 2 - 1^2 = 3 > 0 \implies$ **正定値**。
- **$q_2(x, y) = x^2 + 4xy + y^2$**：対応する実対称行列は $A_2 = \begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}$。
  - 特性多項式 $\chi_{A_2}(t) = (t-1)^2 - 4 = (t-3)(t+1) = 0$ より固有値は $\lambda = 3, -1$（異符号）。また $\det A_2 = 1 - 4 = -3 < 0$。
  - したがって**正定値でない（不定符号）**。実際、$x = (1, -1)^\top \neq 0$ を代入すると $q_2(1, -1) = 1^2 + 4(1)(-1) + (-1)^2 = -2 < 0$ となる。
:::
:::

:::exercise{id="q3"} 問3（講義の確認問題3：二次曲線の分類）
曲線 $x^2 + 4xy + y^2 = 1$ の種類を判定し、主軸変換後の標準形と頂点の座標を求めよ。

:::solution
[▶ 後編 3:39 から見る](video:linear_algebra_12_2@3:39)

問2と同じ実対称行列 $A_2 = \begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}$ に対応する。固有値は $\lambda_1 = 3,\ \lambda_2 = -1$ であり、対応する単位固有ベクトルは
- $\lambda_1 = 3$：$A_2 - 3I = \begin{pmatrix} -2 & 2 \\ 2 & -2 \end{pmatrix} \to \begin{pmatrix} 1 & -1 \\ 0 & 0 \end{pmatrix}$ より $q_1 = \dfrac{1}{\sqrt{2}}\begin{pmatrix} 1 \\ 1 \end{pmatrix}$。
- $\lambda_2 = -1$：$A_2 + I = \begin{pmatrix} 2 & 2 \\ 2 & 2 \end{pmatrix} \to \begin{pmatrix} 1 & 1 \\ 0 & 0 \end{pmatrix}$ より $q_2 = \dfrac{1}{\sqrt{2}}\begin{pmatrix} 1 \\ -1 \end{pmatrix}$。

直交行列 $Q = \dfrac{1}{\sqrt{2}}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$ による主軸変換 $\begin{pmatrix} x \\ y \end{pmatrix} = Q\begin{pmatrix} X \\ Y \end{pmatrix}$ を施すと、$Q^\top A_2 Q = \operatorname{diag}(3, -1)$ なので標準形は
$$3X^2 - Y^2 = 1.$$
固有値が異符号なので、曲線の種類は**双曲線**である。頂点は $(X, Y) = \left(\pm\dfrac{1}{\sqrt{3}}, 0\right)$、元の座標では $\pm\dfrac{1}{\sqrt{3}} q_1 = \pm\left(\dfrac{1}{\sqrt{6}}, \dfrac{1}{\sqrt{6}}\right)$（代入検算：$\frac{1}{6} + \frac{4}{6} + \frac{1}{6} = 1$）。
:::
:::

:::exercise{id="q4"} 問4（主軸変換と単位円上の最大・最小値）
二次形式 $q(x, y) = 3x^2 + 4xy$ について、次に答えよ。

1. 対応する実対称行列 $A$ を直交対角化し、$\det Q = +1$（純粋な回転）となる直交行列 $Q$ を求めよ。
2. 単位円 $x^2 + y^2 = 1$ 上での $q(x, y)$ の最大値と最小値、およびそれらを与える点 $(x, y)$ を求めよ。

:::solution
1. $A = \begin{pmatrix} 3 & 2 \\ 2 & 0 \end{pmatrix}$。特性多項式は
   $$\chi_A(t) = t(t-3) - 4 = t^2 - 3t - 4 = (t-4)(t+1) = 0$$
   より固有値は $\lambda_1 = 4,\ \lambda_2 = -1$。
   - $\lambda_1 = 4$：$A - 4I = \begin{pmatrix} -1 & 2 \\ 2 & -4 \end{pmatrix} \to \begin{pmatrix} 1 & -2 \\ 0 & 0 \end{pmatrix}$ より $q_1 = \dfrac{1}{\sqrt{5}}\begin{pmatrix} 2 \\ 1 \end{pmatrix}$。
   - $\lambda_2 = -1$：$A + I = \begin{pmatrix} 4 & 2 \\ 2 & 1 \end{pmatrix} \to \begin{pmatrix} 1 & 1/2 \\ 0 & 0 \end{pmatrix}$ より固有ベクトルは $(1, -2)^\top$ の定数倍。$\det Q = +1$ にするため符号を反転した $q_2 = \dfrac{1}{\sqrt{5}}\begin{pmatrix} -1 \\ 2 \end{pmatrix}$ を選ぶと、
     $$Q = \frac{1}{\sqrt{5}}\begin{pmatrix} 2 & -1 \\ 1 & 2 \end{pmatrix}, \qquad \det Q = \frac{4 - (-1)}{5} = +1, \qquad Q^\top A Q = \begin{pmatrix} 4 & 0 \\ 0 & -1 \end{pmatrix}.$$

2. $\begin{pmatrix} x \\ y \end{pmatrix} = Q\begin{pmatrix} X \\ Y \end{pmatrix}$ とおくと、$Q$ は長さを保つため $x^2 + y^2 = 1 \iff X^2 + Y^2 = 1$ であり、
   $$q(x, y) = 4X^2 - Y^2 = 4(1 - Y^2) - Y^2 = 4 - 5Y^2.$$
   $0 \le Y^2 \le 1$ より $-1 \le q(x, y) \le 4$ である。
   - **最大値 $4$**：$Y = 0,\ X = \pm 1$ のとき、すなわち $(x, y) = \pm q_1^\top = \pm\left(\dfrac{2}{\sqrt{5}}, \dfrac{1}{\sqrt{5}}\right)$（検算：$3\cdot\frac{4}{5} + 4\cdot\frac{2}{5} = 4$）。
   - **最小値 $-1$**：$X = 0,\ Y = \pm 1$ のとき、すなわち $(x, y) = \pm q_2^\top = \pm\left(-\dfrac{1}{\sqrt{5}}, \dfrac{2}{\sqrt{5}}\right)$（検算：$3\cdot\frac{1}{5} + 4\cdot\left(-\frac{2}{5}\right) = -1$）。
:::
:::

:::exercise{id="q5"} 問5（シルヴェスターの判定法と境界値の確認）
実数パラメータ $k$ を含む 3×3 実対称行列
$$A(k) = \begin{pmatrix} 2 & 1 & 0 \\ 1 & 2 & 1 \\ 0 & 1 & k \end{pmatrix}$$
が正定値となる $k$ の範囲を求めよ。また、その境界の $k$ の値では正定値にならないことを、$x^\top A(k) x = 0$ となる具体的な非零ベクトル $x$ を挙げて確かめよ。

:::solution
主小行列式を左上から順に計算する。

- $\Delta_1 = 2 > 0$。
- $\Delta_2 = \det\begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix} = 4 - 1 = 3 > 0$。
- $\Delta_3 = \det A(k) = 2\det\begin{pmatrix} 2 & 1 \\ 1 & k \end{pmatrix} - 1\det\begin{pmatrix} 1 & 1 \\ 0 & k \end{pmatrix} = 2(2k - 1) - k = 3k - 2$。

シルヴェスターの判定法より、$A(k)$ が正定値となる必要十分条件は $\Delta_1 > 0,\ \Delta_2 > 0,\ \Delta_3 > 0$、すなわち
$$3k - 2 > 0 \iff k > \frac{2}{3}.$$

境界値 $k = \dfrac{2}{3}$ のとき、$A(2/3) x = 0$ を行基本変形で解くと
$$\begin{pmatrix} 2 & 1 & 0 \\ 1 & 2 & 1 \\ 0 & 1 & 2/3 \end{pmatrix} \to \begin{pmatrix} 1 & 0 & -1/3 \\ 0 & 1 & 2/3 \\ 0 & 0 & 0 \end{pmatrix}$$
より非零ベクトル $x = (1, -2, 3)^\top$ が $A(2/3) x = 0$ を満たす。よって $x^\top A(2/3) x = 0$ となり、すべての $x \neq 0$ で $> 0$ という正定値の条件を満たさない（実際 $k = 2/3$ のときは半正定値である）。
:::
:::

:::exercise{id="q6"} 問6（証明：$B^\top B$ の半正定値性と正定値性の条件）
任意の $m \times n$ 実行列 $B$ に対し、$n \times n$ 行列 $A = B^\top B$ について次を証明せよ。

1. $A$ は実対称行列であり、すべての固有値は $0$ 以上である（半正定値）。
2. $A$ が正定値であるための必要十分条件は $\operatorname{rank} B = n$（$B$ の列ベクトルが一次独立であること）である。

:::solution
1. 転置をとると $A^\top = (B^\top B)^\top = B^\top (B^\top)^\top = B^\top B = A$ なので $A$ は実対称行列である。また、任意の $x \in \mathbb{R}^n$ に対し
   $$x^\top A x = x^\top B^\top B x = (Bx)^\top (Bx) = \|Bx\|^2 \ge 0$$
   が成り立つ。$A$ の任意の固有値 $\lambda$（定理1より実数）と対応する単位固有ベクトル $q$（$\|q\| = 1$）をとると、
   $$\lambda = \lambda \|q\|^2 = q^\top (\lambda q) = q^\top A q = \|Bq\|^2 \ge 0.$$
   よって $A$ の固有値はすべて $0$ 以上である。

2. $x^\top A x = \|Bx\|^2$ であるから、
   $$\begin{aligned}
   A \text{ が正定値} &\iff \forall x \neq 0,\ \|Bx\|^2 > 0 \\
   &\iff \forall x \neq 0,\ Bx \neq 0 \\
   &\iff \operatorname{Ker} B = \{0\}.
   \end{aligned}$$
   次元定理（第07回）$\dim \operatorname{Ker} B + \operatorname{rank} B = n$ より、$\operatorname{Ker} B = \{0\} \iff \operatorname{rank} B = n$ である。∎

（注：この結果は、第11回の最小二乗法の正規方程式 $B^\top B x = B^\top b$ で $B^\top B$ が正則になる条件が $\operatorname{rank} B = n$ であることや、8.3 節の特異値分解の根拠と一致しています。）
:::
:::

:::exercise{id="q7"} 問7（証明・概念：実対称なべき等行列＝直交射影行列）
実対称行列 $P \in M_n(\mathbb{R})$ について、次を証明せよ。

1. $P^2 = P$ が成り立つならば、$P$ の固有値は $0$ または $1$ に限る。
2. $P^2 = P$ のとき、スペクトル定理を用いて $\operatorname{tr} P = \operatorname{rank} P$ となることを示せ。
3. 逆に、実対称行列 $P$ の固有値がすべて $0$ または $1$ ならば、$P^2 = P$ が成り立つことを示せ。

:::solution
1. $Pv = \lambda v$（$v \neq 0$）とする。両辺に左から $P$ を掛けると $P^2 v = \lambda Pv = \lambda^2 v$。仮定 $P^2 = P$ より $\lambda^2 v = \lambda v$、すなわち $(\lambda^2 - \lambda)v = 0$。$v \neq 0$ より $\lambda(\lambda - 1) = 0$ なので $\lambda = 0$ または $\lambda = 1$。

2. $P$ は実対称行列なので、スペクトル定理より直交行列 $Q$ と実対角行列 $D = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$ が存在して $Q^\top P Q = D$（$Q^{-1} P Q = D$）となる。(1) より各 $\lambda_i \in \{0, 1\}$ である。$D$ の対角成分のうち $1$ の個数を $r$ とすると、トレースと階数は相似変換（正則行列の掛け算）で不変だから、
   $$\operatorname{tr} P = \operatorname{tr} D = r, \qquad \operatorname{rank} P = \operatorname{rank} D = r.$$
   よって $\operatorname{tr} P = \operatorname{rank} P$ である。

3. 実対称行列 $P$ の固有値がすべて $0$ または $1$ なら、スペクトル定理で $P = Q D Q^\top$ と書け、$D = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$ の各成分は $\lambda_i^2 = \lambda_i$ を満たすので $D^2 = D$ である。よって $Q^\top Q = I$ を使って
   $$P^2 = (Q D Q^\top)(Q D Q^\top) = Q D (Q^\top Q) D Q^\top = Q D^2 Q^\top = Q D Q^\top = P.$$
   ∎

（注：$P^\top = P$ かつ $P^2 = P$ を満たす行列は、像 $\operatorname{Im} P$ への**直交射影行列**そのものであり、その階数 $r$ が射影先の部分空間の次元です。）
:::
:::

## 10. 関連する知識ノード

- 線型代数の教材：前回 [第11回 内積空間と直交化](text:la_11_inner_product)。
- この回のノード：[固有値・対角化とスペクトル定理（二次形式）](node:eigen_quadratic_form)
- 前回（第11回）：[内積空間と直交化・最小二乗法](node:inner_product_orthogonal) — グラム＝シュミット直交化と直交行列がスペクトル定理の帰納法を支えました。
- 関連する線型代数の全ステップ：
  - 第01・02回：[ベクトル・線形結合と連立一次方程式](node:la_vectors_linear_systems)
  - 第03・04回：[行列と線形写像・逆行列](node:linear_algebra_matrix)
  - 第05・06回：[ベクトル空間・基底・次元](node:vector_space_basis)
  - 第07回：[核・像と次元定理](node:kernel_image_rank)
  - 第08回：[表現行列と基底変換](node:change_of_basis)
  - 第09回：[行列式](node:determinant)
- 大学微分積分への直結：
  - [連鎖律・高次偏微分・多変数テイラー](node:chain_rule_taylor)（[多変数テイラー展開とヘッセ行列](text:calc_08_chain_rule_taylor)）
  - [極値・陰関数定理・ラグランジュの未定乗数法](node:extrema_lagrange)（[極値判定とラグランジュの未定乗数法](text:calc_09_extrema_lagrange)）
- さらなる発展へ：
  - [フーリエ解析（波を分解するという考え方）](node:fourier_analysis) — 無限次元内積空間での直交展開。
  - [束縛状態とエネルギー準位](node:bound_states) — エルミート作用素の固有値（実数）が物理の観測値に対応。
  - [2次曲線（放物線・楕円・双曲線）](node:mc_conic_sections) — 高校の標準形から、回転を含む一般の二次曲線へ。
- 次の回：なし（本回をもって線型代数全12回は完結です）。

:::note 第12回のまとめ（および全12回の完結）
[▶ 後編 4:35 から見る](video:linear_algebra_12_2@4:35)

- **基本性質**：実対称行列 $A^\top = A$ では $\langle Ax, y \rangle = \langle x, Ay \rangle$。ここから**固有値はすべて実数**（定理1）と**異なる固有値の固有ベクトルは直交**（定理2）が導かれる。
- **スペクトル定理**：実対称行列 $\iff$ 直交行列で対角化可能（$Q^\top A Q = D$）。証明は次数 $n$ に関する帰納法とグラム＝シュミットの延長による。計算では同じ固有空間の中だけ直交化する。
- **二次形式と主軸変換**：$q(x) = x^\top A x$ は直交変換 $x = Qy$ で $\sum \lambda_i y_i^2$ へ標準化され、2変数曲線 $q(x) = 1$ は固有値の符号で分類できる。
- **正定値性**：すべての $x \neq 0$ で $q(x) > 0 \iff$ 全固有値 $> 0 \iff$ すべての主小行列式 $\Delta_k > 0$（シルヴェスターの判定法）。
- **全12回の道筋**：ベクトル・連立方程式 $\to$ 行列と写像 $\to$ 空間・基底・次元定理 $\to$ 表現行列 $\to$ 行列式 $\to$ 固有値 $\to$ 内積 $\to$ スペクトル定理と二次形式。線型代数の全概念がここで1本の体系として結び付きました。
:::
