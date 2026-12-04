行列は、連立一次方程式の係数を書き留める表であると同時に、ベクトルを別のベクトルへ移す規則でもあります。この章では、行列の列を「標準基底の行き先」として読み、行列の積の計算規則を写像の合成から導きます。計算と図形を結びつけることで、積の順序が重要な理由や、非零の行列どうしの積が零になる理由が見えてきます。

このテキストは線型代数 第03回の講義を、動画を見なくても学べるように再構成したものです。「▶」から対応する動画の場面を確認できます。列ベクトルを右から掛ける規約を一貫して使います。

## 1. 学習目的

1. $Ax$ を列ベクトルの線形結合と成分計算の両方で説明できる。
2. 線形写像の加法性・斉次性を述べ、原点を原点に移すことを示せる。
3. 任意の行列が線形写像を定め、逆に線形写像が標準基底に関して一意な行列で表されることを証明できる。
4. 回転・拡大・せん断・射影・鏡映の行列を、標準基底の像から構成できる。
5. 行列の積を写像の合成から定義し、成分公式・結合法則・分配法則を証明できる。
6. 非可換性と零因子を、具体的な行列と写像の意味で説明できる。

:::note 講義動画との対応
[▶ 動画 0:13 から見る](video:linear_algebra_03_1@0:13)

前半は列の線形結合・線形写像・表現行列、中盤は幾何的な変換と合成、後半は積の注意点・回転の応用・確認問題です。
:::

## 2. 前提知識

[▶ 動画 0:37 から見る](video:linear_algebra_03_1@0:37)

- [ベクトル・線形結合と連立一次方程式](node:la_vectors_linear_systems)：$su+tv$ という線形結合と、和・スカラー倍の分配法則を使います。前回 第02回「連立一次方程式と掃き出し法」で扱った各方程式の左辺は $L_i(x)=\sum_j a_{ij}x_j$ であり、$L_i(su+tv)=sL_i(u)+tL_i(v)$ を満たします。
- 座標平面と三角関数：単位円の点の座標 $(\cos\theta,\sin\theta)$ を使います。回転の向きは反時計回りを正とします。
- 写像の合成：$(g\circ f)(x)=g(f(x))$ は、先に $f$、後に $g$ を作用させるという意味です。

ベクトルはすべて列ベクトルです。横書きで $(x_1,\ldots,x_n)^{\mathsf T}$ と書くとき、ᵀ は転置を表します。零ベクトルを $0$、零行列を $O$、$n$ 次の単位行列を $I_n$ と書き分けます。

## 3. 具体例：数の表からベクトルを移す規則へ

[▶ 動画 1:16 から見る](video:linear_algebra_03_1@1:16)

:::example 列の線形結合として掛ける
$$A=\begin{pmatrix}1&2\\3&1\end{pmatrix},\qquad x=\begin{pmatrix}2\\-1\end{pmatrix}$$

に対し、第1列を2倍し、第2列を引くと

$$Ax=2\begin{pmatrix}1\\3\end{pmatrix}-\begin{pmatrix}2\\1\end{pmatrix}=\begin{pmatrix}0\\5\end{pmatrix}.$$

行ごとの計算も $1\cdot2+2\cdot(-1)=0$、$3\cdot2+1\cdot(-1)=5$ です。同じ操作を「列を組み合わせる」とも「各行の式を計算する」とも読めます。
:::

$Ax=b$ を解くことは、写像 $x\mapsto Ax$ によって指定された $b$ に移る入力を探すことです。上の例では $b=(0,5)^{\mathsf T}$ に対する入力の一つが $(2,-1)^{\mathsf T}$ です。連立方程式と線形写像は、同じ計算の違う見方なのです。

## 4. 定義・基本概念

### 4.1 行列とベクトルの積

[▶ 動画 1:03 から見る](video:linear_algebra_03_1@1:03)

:::definition 列の線形結合としての積
$A$ を $m\times n$ 行列、第 $j$ 列を $a_j\in\mathbb R^m$、$x\in\mathbb R^n$ とする。積 $Ax\in\mathbb R^m$ を

$$Ax=\sum_{j=1}^{n}x_ja_j=\begin{pmatrix}\sum_{j=1}^{n}a_{1j}x_j\\\vdots\\\sum_{j=1}^{n}a_{mj}x_j\end{pmatrix}$$

で定義する。
:::

入力の成分数は列数 $n$、出力の成分数は行数 $m$ です。$Ax=b$ の第 $i$ 成分が $\sum_j a_{ij}x_j=b_i$ なので、前回の連立一次方程式と完全に一致します。

### 4.2 線形写像

[▶ 動画 2:10 から見る](video:linear_algebra_03_1@2:10)

:::definition 線形写像
写像 $f:\mathbb R^n\to\mathbb R^m$ が、任意の $u,v\in\mathbb R^n$ と任意の $c\in\mathbb R$ について

$$f(u+v)=f(u)+f(v),\qquad f(cu)=cf(u)$$

を満たすとき、$f$ を線形写像という。前者が加法性、後者が斉次性である。
:::

この2条件は、任意の実数 $s,t$ について $f(su+tv)=sf(u)+tf(v)$ が成り立つことと同値です。2条件からは順に斉次性と加法性を使えばよく、逆向きは $s=t=1$ と $t=0$ を代入すれば得られます。有限個の線形結合も、同じ性質を繰り返して保たれます。

[▶ 動画 2:52 から見る](video:linear_algebra_03_1@2:52)

$c=0$ として $f(0)=f(0u)=0f(u)=0$。原点が動く写像は線形ではありません。

:::warning 原点が固定されるだけでは不十分
$f(0)=0$ は必要条件です。十分条件ではありません。例えば $f(x)=x^2$ は原点を固定しますが、$f(1+1)=4$ と $f(1)+f(1)=2$ が違い、線形ではありません。線形と判定するには、すべての入力に対する加法性と斉次性を示します。
:::

### 4.3 標準基底と表現行列

標準基底 $e_j$ は、第 $j$ 成分が1で他の成分が0のベクトルです。$\mathbb R^2$ では

$$e_1=\begin{pmatrix}1\\0\end{pmatrix},\qquad e_2=\begin{pmatrix}0\\1\end{pmatrix}.$$

任意の $x$ は $x=\sum_jx_je_j$ と表せます。また $Ae_j=a_j$ です。標準基底の像を**列に並べる**操作が、次の定理の鍵になります。

## 5. 定理・公式

### 5.1 行列と線形写像の対応

[▶ 動画 4:00 から見る](video:linear_algebra_03_1@4:00)

:::theorem 標準基底に関する表現行列
任意の実 $m\times n$ 行列 $A$ は線形写像 $x\mapsto Ax$ を定める。逆に、任意の線形写像 $f:\mathbb R^n\to\mathbb R^m$ に対し、すべての $x$ で $f(x)=Ax$ となる $m\times n$ 行列 $A$ がただ1つ存在する。その行列は

$$A=\begin{pmatrix}f(e_1)&f(e_2)&\cdots&f(e_n)\end{pmatrix}$$

である。各 $f(e_j)$ は1本の列ベクトルを表す。
:::

ここでの一意性は、入力・出力とも標準基底を固定しての主張です。基底を変えると同じ写像の行列表示は変わり得ます（[表現行列と基底変換](node:change_of_basis)）。

### 5.2 平面の基本変換

[▶ 動画 5:08 から見る](video:linear_algebra_03_1@5:08)

以下では $k,\theta$ は実数です。行列の列を見れば、$e_1,e_2$ の移り先が分かります。

$$R(\theta)=\begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix},\qquad D(k)=\begin{pmatrix}k&0\\0&k\end{pmatrix},\qquad H(k)=\begin{pmatrix}1&k\\0&1\end{pmatrix}.$$

- $R(\theta)$ は原点中心の角度 $\theta$ の回転。第1列は $(\cos\theta,\sin\theta)^{\mathsf T}$、第2列はそれより90°先の $(-\sin\theta,\cos\theta)^{\mathsf T}$ です。
- $D(k)$ は $(x,y)^{\mathsf T}\mapsto(kx,ky)^{\mathsf T}$。$k>1$ なら拡大、$0<k<1$ なら縮小です。$k=0$ ならすべて原点へ移ります。
- $H(k)$ は $(x,y)^{\mathsf T}\mapsto(x+ky,y)^{\mathsf T}$ という横方向のせん断。$e_1$ は固定され、$e_2$ は $(k,1)^{\mathsf T}$ へ移ります。

[▶ 動画 5:42 から見る](video:linear_algebra_03_1@5:42)

$$P_x=\begin{pmatrix}1&0\\0&0\end{pmatrix},\qquad S=\begin{pmatrix}1&0\\0&-1\end{pmatrix}.$$

$P_x$ は $x$ 軸への射影で $(x,y)^{\mathsf T}\mapsto(x,0)^{\mathsf T}$、$S$ は $x$ 軸に関する鏡映で $(x,y)^{\mathsf T}\mapsto(x,-y)^{\mathsf T}$ です。射影は高さを捨て、鏡映は高さの符号を逆にします。

### 5.3 合成と行列の積

[▶ 動画 6:33 から見る](video:linear_algebra_03_1@6:33)

:::definition 合成の表現行列としての積
$f:\mathbb R^n\to\mathbb R^m$ の行列を $A$、$g:\mathbb R^m\to\mathbb R^\ell$ の行列を $B$ とする。合成 $g\circ f$ も線形であり、その一意な表現行列を $BA$ と定義する。

$$(g\circ f)(x)=B(Ax)=(BA)x.$$

$B$ は $\ell\times m$、$A$ は $m\times n$、$BA$ は $\ell\times n$ であり、成分は

$$(BA)_{ij}=\sum_{k=1}^{m}b_{ik}a_{kj}$$

で計算できる。すなわち $B$ の第 $i$ 行と $A$ の第 $j$ 列を掛けて足す。
:::

:::warning 合成の順序とサイズ
先に作用する $A$ が右、後に作用する $B$ が左です。$BA$ が定義できても $AB$ が定義できるとは限りません。例えば $A$ が $2\times3$、$B$ が $4\times2$ なら $BA$ は $4\times3$ ですが、$AB$ は内側のサイズ3と4が一致せず定義できません。
:::

### 5.4 積の法則

[▶ 動画 7:48 から見る](video:linear_algebra_03_1@7:48)

:::theorem 結合法則・分配法則・単位行列
各式の和と積が定義できるサイズの行列について

$$(CB)A=C(BA),\qquad C(A+B)=CA+CB,\qquad (A+B)C=AC+BC.$$

$m\times n$ 行列 $A$ に対しては $I_mA=A=AI_n$。単位行列は恒等写像 $x\mapsto x$ を表し、例えば $I_2=\begin{pmatrix}1&0\\0&1\end{pmatrix}$ である。
:::

:::warning 非可換性と零因子
[▶ 動画 8:57 から見る](video:linear_algebra_03_1@8:57)

一般に $AB=BA$ は成り立ちません。90°回転 $R=R(\pi/2)$ と鏡映 $S$ では $RS\ne SR$ です（第7節・問1）。「一般に成り立たない」とは、どの2行列も必ず不等という意味ではありません。

[▶ 動画 9:29 から見る](video:linear_algebra_03_1@9:29)

また、$P_y=\begin{pmatrix}0&0\\0&1\end{pmatrix}$ とすると

$$P_xP_y=\begin{pmatrix}1&0\\0&0\end{pmatrix}\begin{pmatrix}0&0\\0&1\end{pmatrix}=\begin{pmatrix}0&0\\0&0\end{pmatrix}=O.$$

両因子は非零です。$y$ 軸へ移した後、$x$ 軸へ射影すると全部が原点に潰れます。$AB=O$ から一方が零とは結論できず、行列を数のように安易に割ったり、掛かっている行列を消去したりできません。
:::

## 6. 導出・証明

### 6.1 行列が線形写像を定める証明

[▶ 動画 3:22 から見る](video:linear_algebra_03_1@3:22)

:::proof 列の線形結合を使う
$A$ の列を $a_j$ とすると

$$A(u+v)=\sum_j(u_j+v_j)a_j=\sum_ju_ja_j+\sum_jv_ja_j=Au+Av,$$
$$A(cu)=\sum_j(cu_j)a_j=c\sum_ju_ja_j=c(Au).$$

これはベクトルの和とスカラー倍の分配法則だけによります。加法性と斉次性の両方が成立するので、$x\mapsto Ax$ は線形写像です。∎
:::

### 6.2 表現行列の存在と一意性

[▶ 動画 4:12 から見る](video:linear_algebra_03_1@4:12)

:::proof 存在
$f$ を線形とし、第 $j$ 列が $f(e_j)$ の行列 $A$ を作ります。$x=\sum_jx_je_j$ と有限個の線形結合の保存から

$$f(x)=f\left(\sum_jx_je_j\right)=\sum_jx_jf(e_j)=Ax.$$

任意の $x$ に対して成り立つので、求める行列が存在します。∎
:::

[▶ 動画 4:41 から見る](video:linear_algebra_03_1@4:41)

:::proof 一意性
もう一つの $m\times n$ 行列 $B$ が、すべての $x$ で $Bx=f(x)$ を満たすとします。$x=e_j$ を代入すると $Be_j=f(e_j)=Ae_j$。左辺は $B$ の第 $j$ 列、右辺は $A$ の第 $j$ 列です。すべての列が一致するので $B=A$ です。∎
:::

### 6.3 合成が線形であることと積の成分公式

[▶ 動画 6:58 から見る](video:linear_algebra_03_1@6:58)

:::proof 合成と列の像
$f,g$ が線形なら、任意の $s,t,u,v$ について

$$g(f(su+tv))=g(sf(u)+tf(v))=sg(f(u))+tg(f(v)).$$

したがって合成も線形で、§5.1によって一意な行列 $BA$ を持ちます。$A$ の第 $j$ 列を $a_j$ とすると、その第 $j$ 列は

$$(BA)e_j=B(Ae_j)=Ba_j.$$

このベクトルの第 $i$ 成分は $\sum_{k=1}^mb_{ik}a_{kj}$。これが積の成分公式です。公式を先に仮定して合成を説明したのではなく、合成を表す行列の列を求めた結果として公式が出ています。∎
:::

### 6.4 結合法則・分配法則の証明

[▶ 動画 8:03 から見る](video:linear_algebra_03_1@8:03)

:::proof 合成と表現行列の一意性
$f,g,h$ の行列をそれぞれ $A,B,C$ とします。写像の合成は

$$((h\circ g)\circ f)(x)=h(g(f(x)))=(h\circ(g\circ f))(x)$$

なので結合的です。左辺を表す行列は $(CB)A$、右辺は $C(BA)$ です。同じ写像の表現行列の一意性より $(CB)A=C(BA)$。この証明では行列の結合法則を途中で仮定していません。∎
:::

:::proof 分配法則と単位行列
行列の和は成分ごとに定義するので、$(A+B)x=Ax+Bx$ です。$C$ が表す写像の線形性から

$$C((A+B)x)=C(Ax+Bx)=C(Ax)+C(Bx).$$

これを表す行列を一意性によって比較すれば $C(A+B)=CA+CB$。同様に

$$((A+B)C)x=(A+B)(Cx)=A(Cx)+B(Cx)=(AC+BC)x$$

から右側の分配法則を得ます。また $I_nx=x$ であり、恒等写像を前後に合成しても写像は変わらないので、$I_mA=A=AI_n$ です。∎
:::

## 7. 図解・グラフ

[▶ 動画 6:02 から見る](video:linear_algebra_03_1@6:02)

:::figure{src="figures/grid_transforms.svg" alt="元の格子と単位正方形が90度回転、2倍拡大、せん断、射影、鏡映で変形する六つの図。青と桃色の矢印は標準基底の像。"}
**図1** 左上が変換前で、続いて $R(\pi/2),D(2),H(1),P_x,S$ による変換です。青が第1列、桃色が第2列です。単位正方形の点は $se_1+te_2$（$0\le s,t\le1$）なので、その像は $sf(e_1)+tf(e_2)$。2本の像が張る平行四辺形に移り、射影では線分に潰れます。
:::

:::warning 直線の像は点になることもある
直線 $p+tv$ の像は $f(p)+tf(v)$ です。$f(v)\ne0$ なら直線、$f(v)=0$ なら1点です。したがって「線形写像は直線を直線に移す」という説明には、この退化する場合を含める必要があります。
:::

:::figure{src="figures/composition_order.svg" alt="同じベクトル(2,1)について、鏡映してから90度回転する経路と、90度回転してから鏡映する経路を並べた図。終点は(1,2)と(-1,-2)で異なる。"}
**図2** $S$ の後に $R$ を作用させると $(2,1)^{\mathsf T}\mapsto(2,-1)^{\mathsf T}\mapsto(1,2)^{\mathsf T}$。逆順では $(2,1)^{\mathsf T}\mapsto(-1,2)^{\mathsf T}\mapsto(-1,-2)^{\mathsf T}$ です。$RS$ は直線 $y=x$ に関する鏡映、$SR$ は $y=-x$ に関する鏡映です（問1で計算します）。
:::

:::figure{src="figures/zero_product.svg" alt="ベクトル(2,1)をy軸へ射影して(0,1)にし、さらにx軸へ射影すると原点に移る三段階の図。"}
**図3** $(2,1)^{\mathsf T}\mapsto(0,1)^{\mathsf T}\mapsto(0,0)^{\mathsf T}$。どの入力でも2段階目で原点に移ります。$P_xP_y=O$ は、2つの非零の写像の合成が零写像になり得ることを示しています。
:::

## 8. 応用例

### 8.1 回転行列から加法定理へ

[▶ 動画 9:58 から見る](video:linear_algebra_03_1@9:58)

角度 $\beta$ 回してから角度 $\alpha$ 回すと、幾何的には角度 $\alpha+\beta$ の回転になります。したがって、表現行列の一意性から $R(\alpha)R(\beta)=R(\alpha+\beta)$ です。積を成分で書くと

$$R(\alpha)R(\beta)=\begin{pmatrix}\cos\alpha\cos\beta-\sin\alpha\sin\beta&-\cos\alpha\sin\beta-\sin\alpha\cos\beta\\\sin\alpha\cos\beta+\cos\alpha\sin\beta&-\sin\alpha\sin\beta+\cos\alpha\cos\beta\end{pmatrix}.$$

第1列を $R(\alpha+\beta)$ の第1列と比較すれば

$$\cos(\alpha+\beta)=\cos\alpha\cos\beta-\sin\alpha\sin\beta,$$
$$\sin(\alpha+\beta)=\sin\alpha\cos\beta+\cos\alpha\sin\beta$$

が得られます。例えば $R(\pi/2)^2=R(\pi)=-I_2$ であり、90°回転を2回すれば180°回転です。

:::note この導出の立脚点
回転の角度が合成で足されることと、回転が線形写像であることを幾何から理解して、成分の等式を導いています。回転行列の公式を加法定理から証明した場合には、この計算は加法定理の独立した証明ではなく、両者の対応を確認するものになります。
:::

### 8.2 全微分と連鎖律へのつながり

[全微分](text:calc_07_total_differential) では、多変数関数 $F$ の点 $a$ での微分 $DF(a)$ は、微小な入力の変化 $h$ を出力の一次の変化に移す線形写像です。標準基底に関するその表現行列がヤコビ行列 $J_F(a)$ であり、列ベクトル規約では $DF(a)[h]=J_F(a)h$ と書きます。第 $j$ 列は第 $j$ 座標方向の変化への応答です。

[連鎖律](text:calc_08_chain_rule_taylor) の公式

$$J_{G\circ F}(a)=J_G(F(a))J_F(a)$$

も、「先に $F$、後に $G$」に対応する行列が右から左に並んだものです。例えば $F(x,y)=(x+y,2y)$、$G(u,v)=(u-v,v)$ なら

$$J_F=\begin{pmatrix}1&1\\0&2\end{pmatrix},\qquad J_G=\begin{pmatrix}1&-1\\0&1\end{pmatrix},\qquad J_{G\circ F}=\begin{pmatrix}1&-1\\0&2\end{pmatrix}.$$

実際 $G(F(x,y))=(x-y,2y)$ なので、直接微分しても一致します。一般の非線形関数では $J_G$ を評価する点が $F(a)$ になることも忘れないでください。

### 8.3 Python で順序を確かめる

:::code{lang="python" title="Sympy で非可換性と零因子を確認する"}
```python
import sympy as sp
R = sp.Matrix([[0, -1], [1, 0]])
S = sp.diag(1, -1)
Px = sp.diag(1, 0)
Py = sp.diag(0, 1)
print(R*S)    # Matrix([[0, 1], [1, 0]])
print(S*R)    # Matrix([[0, -1], [-1, 0]])
print(Px*Py)  # Matrix([[0, 0], [0, 0]])
```
:::

## 9. 演習問題と解答

[▶ 動画 10:34 から見る](video:linear_algebra_03_1@10:34)

問1〜問3は講義の確認問題です。問4〜問7は理解を確かめるために追加した問題です。まず自分で計算し、答えを写像として説明してから解答を開いてください。

:::exercise{id="q1"} 問1（講義：鏡映と回転の合成）
$x$ 軸鏡映 $S=\begin{pmatrix}1&0\\0&-1\end{pmatrix}$ と90°回転 $R=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$ について、「$S$ の後に $R$」と「$R$ の後に $S$」の行列を求め、図形的意味を述べよ。

:::solution
[▶ 動画 11:16 から見る](video:linear_algebra_03_1@11:16)

「$S$ の後に $R$」は $R\circ S$ なので

$$RS=\begin{pmatrix}0&-1\\1&0\end{pmatrix}\begin{pmatrix}1&0\\0&-1\end{pmatrix}=\begin{pmatrix}0&1\\1&0\end{pmatrix}.$$

$e_1\mapsto e_2$、$e_2\mapsto e_1$、一般の $(x,y)^{\mathsf T}$ は $(y,x)^{\mathsf T}$ へ移り、直線 $y=x$ に関する鏡映です。

逆順は

$$SR=\begin{pmatrix}1&0\\0&-1\end{pmatrix}\begin{pmatrix}0&-1\\1&0\end{pmatrix}=\begin{pmatrix}0&-1\\-1&0\end{pmatrix}.$$

$e_1\mapsto-e_2$、$e_2\mapsto-e_1$、$(x,y)^{\mathsf T}\mapsto(-y,-x)^{\mathsf T}$ なので、直線 $y=-x$ に関する鏡映です。
:::
:::

:::exercise{id="q2"} 問2（講義：1次関数と線形写像）
$f(x)=x+1$（$\mathbb R\to\mathbb R$）が線形写像でないことを示せ。

:::solution
[▶ 動画 12:03 から見る](video:linear_algebra_03_1@12:03)

線形写像なら $f(0)=0$ ですが、$f(0)=1\ne0$ です。加法性を直接見ても $f(1+1)=f(2)=3$ に対し $f(1)+f(1)=2+2=4$ で不一致です。定数項のある1次関数や平行移動は、ここでの線形写像ではありません。
:::
:::

:::exercise{id="q3"} 問3（講義：2回で零になる非零行列）
$A\ne O$ だが $A^2=O$ となる $2\times2$ 行列の例を挙げ、写像で説明せよ。

:::solution
[▶ 動画 12:44 から見る](video:linear_algebra_03_1@12:44)

$$A=\begin{pmatrix}0&1\\0&0\end{pmatrix}\ne O,\qquad A^2=\begin{pmatrix}0&0\\0&0\end{pmatrix}.$$

$e_1\mapsto0$、$e_2\mapsto e_1$ なので、2回でどちらも $0$ へ移ります。一般の入力に対しても $(x,y)^{\mathsf T}\mapsto(y,0)^{\mathsf T}\mapsto(0,0)^{\mathsf T}$。非零なのに2回で零になることが説明できました。
:::
:::

:::exercise{id="q4"} 問4（自作：列の線形結合と行列積）
$$A=\begin{pmatrix}1&2&-1\\0&1&3\end{pmatrix},\quad B=\begin{pmatrix}2&-1\\1&0\end{pmatrix},\quad x=\begin{pmatrix}1\\-1\\2\end{pmatrix}.$$

$Ax$ と $BA$ を求め、$B(Ax)=(BA)x$ を数値で確認せよ。

:::solution
$$Ax=\begin{pmatrix}-3\\5\end{pmatrix},\qquad BA=\begin{pmatrix}2&3&-5\\1&2&-1\end{pmatrix},\qquad B(Ax)=\begin{pmatrix}-11\\-3\end{pmatrix}=(BA)x.$$

例えば $BA$ の第1行第3列は $2(-1)+(-1)3=-5$ です。$BA$ は $2\times3$ で、$\mathbb R^3$ から $\mathbb R^2$ への合成を表します。
:::
:::

:::exercise{id="q5"} 問5（自作：標準基底の像から作る）
線形写像 $f:\mathbb R^2\to\mathbb R^3$ が $f(e_1)=(1,0,2)^{\mathsf T}$、$f(e_2)=(-1,3,1)^{\mathsf T}$ を満たす。表現行列と $f((2,-1)^{\mathsf T})$ を求めよ。また、この指定で $f$ が一意に決まる理由を述べよ。

:::solution
像を列に並べるので

$$A=\begin{pmatrix}1&-1\\0&3\\2&1\end{pmatrix},\qquad f\left(\begin{pmatrix}2\\-1\end{pmatrix}\right)=2\begin{pmatrix}1\\0\\2\end{pmatrix}-\begin{pmatrix}-1\\3\\1\end{pmatrix}=\begin{pmatrix}3\\-3\\3\end{pmatrix}.$$

任意の $x$ は $x_1e_1+x_2e_2$ と書けるので、線形性により $f(x)=x_1f(e_1)+x_2f(e_2)$。標準基底の像がすべての入力の像を決めるからです。
:::
:::

:::exercise{id="q6"} 問6（自作：射影と鏡映を区別する）
§5.2の $P_x,S$ について $P_x^2$ と $S^2$ を求め、写像の意味を説明せよ。さらに $P_xS$ と $SP_x$ を比較せよ。

:::solution
$$P_x^2=\begin{pmatrix}1&0\\0&0\end{pmatrix}=P_x,\qquad S^2=\begin{pmatrix}1&0\\0&1\end{pmatrix}=I_2.$$

射影後は既に $x$ 軸上なので、再び射影しても変わりません。鏡映は2回で元に戻ります。また

$$P_xS=SP_x=\begin{pmatrix}1&0\\0&0\end{pmatrix}=P_x.$$

どちらの順でも $(x,y)^{\mathsf T}$ は $(x,0)^{\mathsf T}$ へ移ります。特定の2行列が可換であることと、すべての行列が可換であることは別の主張です。
:::
:::

:::exercise{id="q7"} 問7（自作：平行移動を含む写像の判定）
$A$ を $m\times n$ 実行列、$b\in\mathbb R^m$ とする。$f(x)=Ax+b$ が線形であるための必要十分条件が $b=0$ であることを証明せよ。

:::solution
必要性：$f$ が線形なら $0=f(0)=A0+b=b$。十分性：$b=0$ なら $f(x)=Ax$ であり、§6.1より線形です。したがって条件は $b=0$。$Ax+b$ という形はアフィン写像と呼ばれますが、線形写像となるのは定数ベクトルが零の場合です。
:::
:::

## 10. 関連する知識ノード

- 線型代数の教材：前回 [第02回 連立一次方程式と掃き出し法](text:la_02_gaussian_elimination)／次回 [第04回 逆行列と基本行列](text:la_04_inverse_elementary)。
- 前提・前回：[ベクトル・線形結合と連立一次方程式](node:la_vectors_linear_systems)。第02回の連立方程式を $Ax=b$ という写像の式に読み替えました。
- この回と次回：[行列と線形写像・逆行列](node:linear_algebra_matrix)。次回 第04回「逆行列と基本行列」では写像を元に戻す逆行列と、行基本変形を表す基本行列へ進みます。
- 発展：[表現行列と基底変換](node:change_of_basis)。標準基底以外で同じ写像を表す場合の考え方です。
- 接続：[全微分とヤコビ行列](node:total_differential)、[連鎖律と多変数テイラー](node:chain_rule_taylor)。微分という線形写像の合成にも、同じ積の順序が現れます。

:::note 第03回のまとめ
[▶ 動画 13:25 から見る](video:linear_algebra_03_1@13:25)

$Ax$ は列の線形結合です。線形写像は標準基底の像を列に並べた行列で一意に表されます。合成 $g\circ f$ の行列は $BA$ であり、この対応と一意性から結合法則が従います。一方、積の順序は自由に変えられず、非零行列どうしの積が零になることもあります。計算した行列を「基底がどこへ移るか」に戻して読む習慣をつけましょう。
:::
