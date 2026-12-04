# 核・像と次元定理

線形写像は、入力のどの方向を失い、出力のどの範囲まで届くのでしょうか。核は「0 に移る入力」、像は「実際に届く出力」を集めた空間です。この二つを次元で測ると、連立方程式の自由度も、単射・全射の判定も一つの定理から理解できます。

本教材は線型代数 第07回の内容を、定義、証明、計算の順に読み直せる形にまとめたものです。動画へのリンクから対応する場面を確認できます。以下、同じ体 $K$ 上の有限次元ベクトル空間を扱い、具体例では $K=\mathbb R$ とします。

## 1. 学習目的

1. 一般のベクトル空間の線形写像を判定できる。
2. 核と像を定義し、部分空間であることを証明できる。
3. 単射と核の関係を両方向に証明できる。
4. 核の基底を延長して次元定理を証明できる。
5. 行列の核・像の基底と階数を掃き出しで求められる。
6. 階数で可解性を判定し、積の階数不等式を証明できる。

:::note 講義動画との対応
[▶ 動画 0:00 から見る](video:linear_algebra_07_1@0:00)
前回の基底・次元から、今回の核・像へ進みます。基底の延長が証明の中心です。
:::

## 2. 前提知識

[ベクトル空間・基底・次元](node:vector_space_basis)で学んだ次の事実を使います。

- 部分空間は $0$ を含み、和とスカラー倍で閉じる集合です。
- 基底 $e_1,\ldots,e_n$ に対して、各元は $v=\sum a_i e_i$ と一意に表せます。
- 一次独立な組は全体の基底へ延長できます。
- $U\subset V$ なら $\dim U\leq\dim V$。有限次元で等号なら $U=V$ です。

[行列・線形写像](node:linear_algebra_matrix)の列ベクトル規約を使います。$A=(a_1\ \cdots\ a_n)$ なら $Ax=\sum x_j a_j$ です。$P_d$ は次数が $d$ 以下の多項式の空間で、基底 $1,x,\ldots,x^d$ より $\dim P_d=d+1$ です。

## 3. 具体例

[▶ 動画 1:26 から見る](video:linear_algebra_07_1@1:26)

:::example 奥行きだけを失う射影
$\pi:\mathbb R^3\to\mathbb R^2$ を $\pi(x,y,z)=(x,y)$ とします。$(2,-1,0)$ と $(2,-1,5)$ はどちらも $(2,-1)$ に移ります。失われる方向は $z$ 軸です。

$$\operatorname{Ker}\pi=\{(0,0,t)^{\mathsf T}:t\in\mathbb R\},\qquad \operatorname{Im}\pi=\mathbb R^2.$$

核の次元は1、像の次元は2で、入力の次元 $3=1+2$ が回収できます。核と像はそれぞれ異なる空間に属するので、これを集合の和と読むのではありません。
:::

## 4. 定義・基本概念

### 4.1 線形写像

[▶ 動画 0:47 から見る](video:linear_algebra_07_1@0:47)

:::definition 線形性
$f:V\to W$ が線形写像であるとは、任意の $u,v\in V$、$c\in K$ に対して
$$f(u+v)=f(u)+f(v),\qquad f(cu)=cf(u)$$
を満たすことです。したがって $f(0)=0$、$f(au+bv)=af(u)+bf(v)$ が成り立ちます。
:::

行列による $x\mapsto Ax$ だけでなく、微分 $D:P_3\to P_2$、$Dp=p'$ や、評価写像 $\mathrm{ev}_1:P_2\to\mathbb R$、$p\mapsto p(1)$ も線形です。実際、$(ap+bq)'=ap'+bq'$、$(ap+bq)(1)=ap(1)+bq(1)$ です。

### 4.2 核・像・階数

:::definition 核と像
$$\operatorname{Ker}f=\{v\in V:f(v)=0\},\qquad \operatorname{Im}f=\{f(v):v\in V\}.$$
核は定義域 $V$ の中、像は終域 $W$ の中にあります。単射は $f(u)=f(v)\Rightarrow u=v$、全射は $\operatorname{Im}f=W$ という性質です。
:::

[▶ 動画 5:08 から見る](video:linear_algebra_07_1@5:08)

:::definition 行列の階数
$m\times n$ 行列 $A$ に対して
$$\operatorname{Ker}A=\{x\in\mathbb R^n:Ax=0\},\quad \operatorname{Im}A=\operatorname{span}\{a_1,\ldots,a_n\},\quad \operatorname{rank}A=\dim\operatorname{Im}A.$$
列空間の次元を列階数、行ベクトルの張る空間の次元を行階数といいます。
:::

## 5. 定理・公式

[▶ 動画 1:58 から見る](video:linear_algebra_07_1@1:58)

:::theorem 核と像の基本性質
$\operatorname{Ker}f$ は $V$ の部分空間、$\operatorname{Im}f$ は $W$ の部分空間です。また、$f$ が単射であることと $\operatorname{Ker}f=\{0\}$ は同値です。
:::

[▶ 動画 3:11 から見る](video:linear_algebra_07_1@3:11)

:::theorem 次元定理（rank-nullity）
$V$ が有限次元、$f:V\to W$ が線形なら
$$\dim V=\dim\operatorname{Ker}f+\dim\operatorname{Im}f.$$
特に $A$ が $m\times n$、$r=\operatorname{rank}A$ なら $\dim\operatorname{Ker}A=n-r$ です。
:::

[▶ 動画 6:17 から見る](video:linear_algebra_07_1@6:17)

:::theorem 行列と可解性
列階数＝行階数＝簡約階段形のピボット数です。像の基底は、ピボット列に対応する**元の行列の列**から取れます。
$$Ax=b\text{ が可解}\iff b\in\operatorname{Im}A\iff\operatorname{rank}A=\operatorname{rank}[A\mid b].$$
さらに $\dim V=\dim W$ なら、線形写像 $f:V\to W$ について単射と全射は同値です。
:::

:::warning 次元を数える場所
次元定理の左辺は終域の次元ではなく、**定義域の次元**です。$r\leq\min(m,n)$ であり、全射の条件は $r=m$、単射の条件は $r=n$ です。
:::

## 6. 導出・証明

### 6.1 部分空間性と単射の判定

:::proof 部分空間性
線形性から $f(0)=f(0+0)=f(0)+f(0)$、よって $f(0)=0$ です。核は $0$ を含みます。$u,v\in\operatorname{Ker}f$ なら $f(u+v)=0+0=0$、$f(cu)=c0=0$ なので和・スカラー倍で閉じています。

像も $0=f(0)$ を含みます。$y=f(u),z=f(v)$ が像の元なら $y+z=f(u+v)$、$cy=f(cu)$ も像の元なので、像も部分空間です。
:::

[▶ 動画 2:26 から見る](video:linear_algebra_07_1@2:26)

:::proof 単射 $\iff$ 核が $\{0\}$
単射なら、$v\in\operatorname{Ker}f$ に対して $f(v)=0=f(0)$ から $v=0$ です。逆に核が $\{0\}$ なら、$f(u)=f(v)$ より $f(u-v)=0$。したがって $u-v\in\operatorname{Ker}f=\{0\}$ で $u=v$、つまり単射です。
:::

### 6.2 核の基底を延長する

[▶ 動画 3:57 から見る](video:linear_algebra_07_1@3:57)

:::proof 次元定理
$\operatorname{Ker}f$ の基底を $u_1,\ldots,u_k$ とし、これを $V$ の基底
$$u_1,\ldots,u_k,v_1,\ldots,v_r$$
へ延長します。$k=0$ や $r=0$ のときは対応する組を空の組と読みます。

**張ること。** 任意の $w\in\operatorname{Im}f$ は $w=f(v)$ と書けます。基底で $v=\sum a_i u_i+\sum c_jv_j$ と展開すると
$$w=\sum a_i f(u_i)+\sum c_j f(v_j)=\sum c_j f(v_j).$$
したがって $f(v_1),\ldots,f(v_r)$ は像を張ります。

**一次独立であること。** $\sum c_jf(v_j)=0$ と仮定します。線形性により $\sum c_jv_j\in\operatorname{Ker}f$ なので、ある $d_i$ で $\sum c_jv_j=\sum d_i u_i$ と書けます。移項して
$$\sum d_i u_i-\sum c_jv_j=0.$$
延長後の組は $V$ の基底で一次独立なので、すべての $c_j,d_i$ は0です。よって像の基底は $r$ 本、$\dim V=k+r=\dim\operatorname{Ker}f+\dim\operatorname{Im}f$ です。
:::

### 6.3 ピボット・行階数・可解性

:::proof ピボット列は元の行列から選ぶ
行基本変形後の簡約階段形を $R=EA$ とします。$E$ は逆変形を持つので可逆です。係数列 $c$ に対して $Ac=0\iff Rc=0$。つまり列の一次関係が保存されます。

$R$ のピボット列は異なる標準単位ベクトルで一次独立です。その他の列はピボット列の線形結合です。その一次関係を元の $A$ に戻すと、対応する列が一次独立で全列を張ることがわかります。

行基本変形で各行は元の行の線形結合になり、逆変形もあるので行空間は変わりません。$R$ の非零行は、各ピボット位置を見れば係数がすべて0となるため一次独立です。非零行の本数はピボット数 $r$ なので行階数も列階数も $r$ です。
:::

:::proof 可解性と同次元の系
$Ax=b$ は $b=\sum x_j a_j$ と同じなので、可解性は $b\in\operatorname{Im}A$ と同値です。列 $b$ を追加して張る空間の次元が増えないことは、$b$ が元の列空間に属することと同値なので、階数の判定式が従います。

$\dim V=\dim W=n$ なら、単射 $\iff\dim\operatorname{Ker}f=0\iff\dim\operatorname{Im}f=n\iff\operatorname{Im}f=W\iff$ 全射です。最後から二つ目の同値には、有限次元部分空間の次元の等号条件を使っています。
:::

## 7. 図解・グラフ

:::figure{src="figures/projection.svg" alt="3次元の格子とz軸が2次元平面へ射影され、z軸は原点へ移る図"}
**図1** $\pi(x,y,z)=(x,y)$。左の赤い核は1次元、右の像は2次元です。像は終域内に描いています。
:::

:::figure{src="figures/basis_extension.svg" alt="核の基底を全体の基底へ延長し、残りの像が像空間の基底になる模式図"}
**図2** 核の基底 $u_i$ を延長した残り $v_j$ の像が、像の基底になります。図は $k=1,r=2$ の場合です。
:::

:::figure{src="figures/fibers.svg" alt="射影で同じ点へ移る平行な直線と核の関係を示す図"}
**図3** $f(x,y)=x$ では、同じ出力の逆像は核に平行な直線です。$f(v)=b$ の全解は、特解 $v_0$ があれば $v_0+\operatorname{Ker}f$ となります。
:::

## 8. 応用例

### 8.1 主例：3×4 行列を最後まで計算する

[▶ 動画 7:01 から見る](video:linear_algebra_07_1@7:01)

$$A=\begin{pmatrix}1&2&0&1\\2&4&1&3\\3&6&1&4\end{pmatrix}.$$

まず $R_2\leftarrow R_2-2R_1$、次に $R_3\leftarrow R_3-3R_1$、最後に $R_3\leftarrow R_3-R_2$ とします。

$$A\longrightarrow\begin{pmatrix}1&2&0&1\\0&0&1&1\\3&6&1&4\end{pmatrix}\longrightarrow\begin{pmatrix}1&2&0&1\\0&0&1&1\\0&0&1&1\end{pmatrix}\longrightarrow\begin{pmatrix}1&2&0&1\\0&0&1&1\\0&0&0&0\end{pmatrix}=R.$$

[▶ 動画 7:13 から見る](video:linear_algebra_07_1@7:13)

ピボットは第1・3列なので $\operatorname{rank}A=2$、像の基底は
$$a_1=\begin{pmatrix}1\\2\\3\end{pmatrix},\qquad a_3=\begin{pmatrix}0\\1\\1\end{pmatrix}.$$
実際、$a_2=2a_1$、$a_4=a_1+a_3$ です。

[▶ 動画 7:52 から見る](video:linear_algebra_07_1@7:52)

$Rx=0$ は $x_1+2x_2+x_4=0$、$x_3+x_4=0$。自由変数 $x_2=s,x_4=t$ を使うと
$$x=s\begin{pmatrix}-2\\1\\0\\0\end{pmatrix}+t\begin{pmatrix}-1\\0\\-1\\1\end{pmatrix}.$$
この2本は、それぞれ第2・4成分を見ると一次独立です。ともに $A$ を掛けて0になるので核の基底であり、$\dim\operatorname{Ker}A=2$、$4=2+2$ です。

:::warning 行変形で列空間は変わる
$R$ の第1・3列は $(1,0,0)^{\mathsf T},(0,1,0)^{\mathsf T}$ です。元の像は $z=x+y$ を満たす平面なので、この2本はどちらも元の像に入りません。保存されるのは列の一次関係であり、列そのものや列空間ではありません。
:::

### 8.2 可解性と自由度

同じ $A$ に対し $b=(1,3,4)^{\mathsf T}=a_1+a_3$ なら $Ax=b$ は可解です。特解は $x_0=(1,0,1,0)^{\mathsf T}$。任意の解 $x$ に対し $A(x-x_0)=0$ なので、全解は
$$x=x_0+s\begin{pmatrix}-2\\1\\0\\0\end{pmatrix}+t\begin{pmatrix}-1\\0\\-1\\1\end{pmatrix}.$$
拡大係数行列は
$$\left(\begin{array}{cccc|c}1&2&0&1&1\\2&4&1&3&3\\3&6&1&4&4\end{array}\right)$$
で階数2です。一方、$b'=(0,0,1)^{\mathsf T}$ は $z=x+y$ を満たさず、$\operatorname{rank}[A\mid b']=3>2$ なので解がありません。解がある場合の自由度は常に $n-r$ です。非同次方程式の解集合自体は、一般には部分空間ではありません。

### 8.3 多項式と微分積分への接続

評価写像は定数多項式 $c$ を $c$ に移すので全射です。したがって
$$\dim\{p\in P_2:p(1)=0\}=3-1=2.$$
具体的には $p=a+bx+cx^2$ で $a+b+c=0$ なので $p=b(x-1)+c(x^2-1)$。基底は $x-1,x^2-1$ です。前回の部分空間を、今回は次元定理で捉え直しました。

微分 $D:P_3\to P_2$ は核が定数多項式の空間、像が $P_2$ 全体なので $4=1+3$ です。任意の $a+bx+cx^2$ は $ax+\frac b2x^2+\frac c3x^3$ の微分として得られます。

[ラグランジュの未定乗数法](text:calc_09_extrema_lagrange)で複数の制約を扱う際にも、制約の勾配の一次独立性は、それらを行に並べたヤコビ行列の階数の条件になります。例えば $g_1=x+y$、$g_2=z$ の行列は $\begin{pmatrix}1&1&0\\0&0&1\end{pmatrix}$ で階数2、線形化した制約を保つ方向の空間は次元 $3-2=1$ です。

:::code{lang="python" title="Sympy で核・像・階数を確かめる"}
```python
import sympy as sp
A = sp.Matrix([[1,2,0,1], [2,4,1,3], [3,6,1,4]])
print(A.rref())           # ピボットの添字は (0, 2)
print(A.columnspace())    # 元の A の列から像の基底
print(A.nullspace())      # 核の基底2本
print(A.rank())           # 2
```
:::

## 9. 演習問題と解答

[▶ 動画 8:53 から見る](video:linear_algebra_07_1@8:53)

問1〜3は講義の確認問題、問4〜6は補充問題です。

:::exercise{id="q1"} 問1（講義：核と像の計算）
$$B=\begin{pmatrix}1&1&2&0\\0&1&1&1\\1&2&3&1\end{pmatrix}$$
の核と像の基底と次元を求めよ。
:::solution
[▶ 動画 9:30 から見る](video:linear_algebra_07_1@9:30)

$R_3\leftarrow R_3-R_1$ で
$$\begin{pmatrix}1&1&2&0\\0&1&1&1\\0&1&1&1\end{pmatrix}.$$
[▶ 動画 9:36 から見る](video:linear_algebra_07_1@9:36)

次に $R_3\leftarrow R_3-R_2$、$R_1\leftarrow R_1-R_2$ により
$$\begin{pmatrix}1&1&2&0\\0&1&1&1\\0&0&0&0\end{pmatrix}\longrightarrow\begin{pmatrix}1&0&1&-1\\0&1&1&1\\0&0&0&0\end{pmatrix}.$$

[▶ 動画 9:56 から見る](video:linear_algebra_07_1@9:56)

ピボットは第1・2列で $\operatorname{rank}B=2$。像の基底は $\begin{pmatrix}1\\0\\1\end{pmatrix},\begin{pmatrix}1\\1\\2\end{pmatrix}$、次元は2です。

$x_3=s,x_4=t$ とすると $x_1=-s+t,x_2=-s-t$。核の基底は $\begin{pmatrix}-1\\-1\\1\\0\end{pmatrix},\begin{pmatrix}1\\-1\\0\\1\end{pmatrix}$、次元は2です。両方に $B$ を掛けると0となり、$4=2+2$ です。
:::
:::

:::exercise{id="q2"} 問2（講義：同次元の空間）
$\dim V=\dim W=n$ の線形写像 $f:V\to W$ について、単射 $\iff$ 全射を示せ。
:::solution
[▶ 動画 10:35 から見る](video:linear_algebra_07_1@10:35)

単射 $\iff\operatorname{Ker}f=\{0\}\iff\dim\operatorname{Ker}f=0\iff\dim\operatorname{Im}f=n\iff\operatorname{Im}f=W\iff$ 全射です。次元定理と、有限次元部分空間の次元の等号条件を使いました。$n=0$ でも成り立ちます。
:::
:::

:::exercise{id="q3"} 問3（講義：積の階数）
$A$ を $m\times n$ 行列、$B$ を $n\times p$ 行列とするとき、$\operatorname{rank}(AB)\leq\min(\operatorname{rank}A,\operatorname{rank}B)$ を示せ。
:::solution
[▶ 動画 11:16 から見る](video:linear_algebra_07_1@11:16)

$\operatorname{Im}(AB)\subset\operatorname{Im}A$ なので $\operatorname{rank}(AB)\leq\operatorname{rank}A$ です。また $Bx=0\Rightarrow ABx=0$ より $\operatorname{Ker}B\subset\operatorname{Ker}(AB)$。両写像の定義域は $\mathbb R^p$ なので
$$\operatorname{rank}(AB)=p-\dim\operatorname{Ker}(AB)\leq p-\dim\operatorname{Ker}B=\operatorname{rank}B.$$
二つを合わせれば求める不等式です。
:::
:::

:::exercise{id="q4"} 問4（自作：可解性と全解）
$C=\begin{pmatrix}1&0&1\\0&1&1\end{pmatrix}$ の核と像の基底を求め、$Cx=(2,3)^{\mathsf T}$ の全解を求めよ。
:::solution
$C$ は既に簡約階段形で、核の基底は $(-1,-1,1)^{\mathsf T}$、次元1。像の基底は $(1,0)^{\mathsf T},(0,1)^{\mathsf T}$、次元2です。全解は $x=(2-t,3-t,t)^{\mathsf T}$。$3=1+2$ で、任意の右辺に解がありますが単射ではありません。
:::
:::

:::exercise{id="q5"} 問5（自作：多項式の評価）
$F:P_2\to\mathbb R^2$、$F(p)=(p(0),p(1))$ の核の基底と階数を求めよ。
:::solution
$p=a+bx+cx^2$ とすると $F(p)=(a,a+b+c)$。核では $a=0,b=-c$ なので基底は $x^2-x$、次元1です。任意の $(u,v)$ は $p=u+(v-u)x$ の像なので全射、階数2。$3=1+2$ です。
:::
:::

:::exercise{id="q6"} 問6（自作：核が同じなら写像も同じか）
$f,g:\mathbb R^2\to\mathbb R$ が同じ核を持つとき、$f=g$ といえるか。反例または証明を与えよ。
:::solution
いえません。$f(x,y)=x$、$g(x,y)=2x$ はどちらも核が $\{(0,t):t\in\mathbb R\}$、階数1ですが、$f(1,0)=1\ne2=g(1,0)$ です。核は失われる方向を表しますが、残る方向への写し方の倍率までは決めません。
:::
:::

## 10. 関連する知識ノード

- 線型代数の教材：前回 [第06回 一次独立・基底・次元](text:la_06_basis_dimension)／次回 [第08回 表現行列と基底変換](text:la_08_change_of_basis)。
- 前提：[ベクトル空間・基底・次元](node:vector_space_basis) — 基底の延長と部分空間の次元。
- この回：[核・像と次元定理](node:kernel_image_rank) — 消える方向と届く方向を測る。
- 計算の基礎：[行列・線形写像](node:linear_algebra_matrix) — 掃き出しと列ベクトル。
- 次回：[表現行列と基底変換](node:change_of_basis) — 同じ写像を別の基底で表す。

:::note まとめ
[▶ 動画 12:16 から見る](video:linear_algebra_07_1@12:16)

核と像は部分空間です。単射性は核が $\{0\}$ かで判定でき、次元定理は $\dim V=\dim\operatorname{Ker}f+\dim\operatorname{Im}f$ と述べます。行列では階数が像の次元、自由度が核の次元です。ピボット番号を求めたら像の基底は元の列から選び、核の基底は自由変数で組み立てて元の行列へ代入して確かめましょう。
:::
