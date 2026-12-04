平面に2本の矢印があれば、その伸び縮みと足し算だけで、どこへでも移動できるでしょうか。同じ方向を向いた2本では直線から出られません。この違いを、成分計算と図形の両方で説明するのが、線型代数の出発点です。

本章は第01回の前編・後編を、独立して読める教材に組み直したものです。数ベクトルから線形結合、張る空間へ進み、最後に「ある点へ届くか」という問いを連立一次方程式に読み替えます。各所の「▶」から対応する動画の場面を確認できます。

## 1. 学習目的

1. $\mathbb R^n$ の数ベクトルを列ベクトルで表し、成分と矢印の対応を説明できる。
2. 和とスカラー倍を成分で計算し、基本法則を説明できる。
3. 線形結合の係数を正・負・零の実数として扱える。
4. span を線形結合全体の集合として定義し、零ベクトルを含み演算で閉じることを証明できる。
5. 平面を張る条件と、空間内の直線・平面の意味を説明できる。
6. span への所属を連立一次方程式の可解性として判定できる。

:::note 講義動画との対応
前編は列ベクトル・基本演算・span・連立方程式への接続を扱います。[▶ 前編 0:00 から見る](video:linear_algebra_01_1@0:00)

後編は連立方程式との対応を引き継ぎ、平面を張る条件と確認問題へ進みます。[▶ 後編 0:00 から見る](video:linear_algebra_01_2@0:00)
:::

全12回の地図では、第1〜4回がベクトル・連立方程式・行列・逆行列の計算の土台、第5〜8回がベクトル空間・基底・次元・核と像・表現行列、第9〜10回が行列式・固有値・対角化、第11〜12回が内積・直交化・対称行列のスペクトル定理です。本章では最初の問いに絞ります。[▶ 前編 1:21 から見る](video:linear_algebra_01_1@1:21)

## 2. 前提知識

必要なのは座標平面と実数の計算、2元・3元の連立一次方程式です。[平面ベクトルと内積](node:mc_plane_vectors)では矢印と成分を、[空間ベクトルと図形](node:mc_space_vectors)では空間の座標を確認できます。内積の計算は本章の前提にはしません。

実数の分配法則 $a(r+s)=ar+as$ と、同じ数を両辺に足しても等式が保たれることを使います。集合の等しさ $A=B$ を証明するときには、$A\subset B$ と $B\subset A$ の両方を示します。これは後の平面の方程式で重要になります。

## 3. 具体例：2本の矢印で届く場所

[▶ 前編 6:19 から見る](video:linear_algebra_01_1@6:19)

まず $u=(2,1)^{\top}$、$v=(1,2)^{\top}$ を考えます。右肩の $\top$ は転置、つまり横の並びを縦にしたものという意味です。

$$2\begin{pmatrix}2\\1\end{pmatrix}-\begin{pmatrix}1\\2\end{pmatrix}=\begin{pmatrix}4-1\\2-2\end{pmatrix}=\begin{pmatrix}3\\0\end{pmatrix}.$$

斜めの矢印でも、組み合わせれば水平方向に移動できます。整数の係数だけを許すと斜めの格子点ですが、実数の係数を許せば格子の間も埋められます。実際、任意の $(x,y)^{\top}$ に対して

$$\alpha=\frac{2x-y}{3},\qquad\beta=\frac{-x+2y}{3}$$

を選ぶと $\alpha u+\beta v=(x,y)^{\top}$ です。図の印象を、この係数の式が裏付けます。

[▶ 後編 0:21 から見る](video:linear_algebra_01_2@0:21)

一方、$p=(1,2)^{\top}$、$q=(2,4)^{\top}$ は $q=2p$ なので

$$\alpha p+\beta q=(\alpha+2\beta)p.$$

結果はいつも直線 $y=2x$ の上です。2本あるという本数だけでは、届く範囲は決まりません。

## 4. 定義・基本概念

### 4.1 数ベクトルと列ベクトル

[▶ 前編 2:05 から見る](video:linear_algebra_01_1@2:05)

:::definition $\mathbb R^n$ の数ベクトル
$n$ を正の整数とする。実数 $v_1,\ldots,v_n$ を並べたものを数ベクトルといい、本シリーズでは列ベクトルで表す。

$$v=\begin{pmatrix}v_1\\v_2\\\vdots\\v_n\end{pmatrix}\in\mathbb R^n,\qquad 0=\begin{pmatrix}0\\0\\\vdots\\0\end{pmatrix}.$$

ベクトルの等号は、同じ位置の成分がすべて等しいことを意味する。全成分が零のものを零ベクトルという。
:::

[▶ 前編 2:53 から見る](video:linear_algebra_01_1@2:53)

$\mathbb R^2$ の $(3,2)^{\top}$ は原点から右へ3、上へ2進む矢印です。$\mathbb R^3$ なら原点から $(x_1,x_2,x_3)$ への矢印です。図に描きにくい $n$ でも成分での計算は同じです。零ベクトルは移動しない矢印に当たります。

### 4.2 和とスカラー倍

[▶ 前編 3:37 から見る](video:linear_algebra_01_1@3:37)

:::definition 成分ごとの演算
$u,v\in\mathbb R^n$、$c\in\mathbb R$ に対して

$$u+v=\begin{pmatrix}u_1+v_1\\\vdots\\u_n+v_n\end{pmatrix},\qquad cu=\begin{pmatrix}cu_1\\\vdots\\cu_n\end{pmatrix}.$$

実数 $c$ をスカラー、$cu$ をスカラー倍という。
:::

和は矢印をつないだ移動、または平行四辺形の対角線です。$c>0$ なら向きを保ち長さを $c$ 倍し、$c<0$ なら逆向きで長さを $|c|$ 倍します。$(-1)u=-u$ は逆ベクトル、$0u=0$ です。

### 4.3 線形結合

[▶ 前編 5:38 から見る](video:linear_algebra_01_1@5:38)

:::definition 線形結合（一次結合）
$v_1,\ldots,v_k\in\mathbb R^n$ と実数 $a_1,\ldots,a_k$ に対して

$$a_1v_1+\cdots+a_kv_k$$

をこれらのベクトルの線形結合という。
:::

係数には負も零も許されます。和は係数がともに1の場合、スカラー倍は1本だけの場合です。全係数を零にすれば零ベクトルになります。

### 4.4 張る空間

[▶ 前編 6:59 から見る](video:linear_algebra_01_1@6:59)

:::definition span
与えられたベクトルの線形結合全体の集合を、それらが張る空間といい、

$$\operatorname{span}\{v_1,\ldots,v_k\}=\left\{\sum_{i=1}^k a_iv_i\ \middle|\ a_1,\ldots,a_k\in\mathbb R\right\}$$

と書く。
:::

$v\ne0$ なら $\operatorname{span}\{v\}$ は原点を通る直線です。$v=0$ なら $\operatorname{span}\{0\}=\{0\}$ です。

:::warning 1個のベクトルと集合を区別する
線形結合は係数を決めた結果のベクトル、span は係数をすべて動かした結果の集合です。また、係数を非負や整数だけに制限した集合は、ここで定義した span とは異なります。
:::

## 5. 定理・公式

### 5.1 8つの基本法則

[▶ 前編 4:27 から見る](video:linear_algebra_01_1@4:27)

:::theorem 和・スカラー倍の法則
任意の $u,v,w\in\mathbb R^n$ と $a,b\in\mathbb R$ に対して次が成立する。

$$u+v=v+u,\qquad (u+v)+w=u+(v+w),$$
$$u+0=u,\qquad u+(-u)=0,$$
$$a(u+v)=au+av,\qquad (a+b)u=au+bu,$$
$$ (ab)u=a(bu),\qquad 1u=u.$$
:::

数ベクトルの演算が実数の計算法則を引き継ぐので、係数を整理する計算ができます。

### 5.2 span の閉性とその系

[▶ 前編 7:34 から見る](video:linear_algebra_01_1@7:34)

:::theorem span は零を含み、和とスカラー倍で閉じる
$W=\operatorname{span}\{v_1,\ldots,v_k\}\subset\mathbb R^n$ とする。$0\in W$ であり、$u,w\in W$ なら $u+w\in W$、$u\in W$ と $c\in\mathbb R$ なら $cu\in W$ である。
:::

「閉じる」とは、指定した演算をしてもその集合の外へ出ないことです。

[▶ 前編 8:31 から見る](video:linear_algebra_01_1@8:31)

:::theorem 系：span の元の線形結合
$w_1,\ldots,w_m\in W$ なら、任意の実数 $c_1,\ldots,c_m$ に対し $\sum_{j=1}^m c_jw_j\in W$ である。
:::

### 5.3 平面全体を張る条件

[▶ 後編 0:58 から見る](video:linear_algebra_01_2@0:58)

:::theorem $\mathbb R^2$ を張る条件
$u=(a,c)^{\top}$、$v=(b,d)^{\top}$ に対し

$$\operatorname{span}\{u,v\}=\mathbb R^2\quad\Longleftrightarrow\quad ad-bc\ne0.$$

$ad-bc\ne0$ のとき、任意の $(x,y)^{\top}$ を表す係数は

$$c_1=\frac{dx-by}{ad-bc},\qquad c_2=\frac{-cx+ay}{ad-bc}$$

であり、一意に定まる。
:::

$ad-bc$ は2×2の行列式と呼ばれる数です。ここでは成分から直接計算できる判定式として使います。零ベクトルを含む場合も定理に含まれます。

## 6. 導出・証明

### 6.1 基本法則の成分による証明

:::proof 分配法則と残りの法則
任意の $i=1,\ldots,n$ に対して

$$\bigl(a(u+v)\bigr)_i=a(u_i+v_i)=au_i+av_i=(au+av)_i.$$

中央の等号は実数の分配法則です。すべての成分が等しいのでベクトルも等しくなります。同様に各成分で

$$u_i+v_i=v_i+u_i,\quad (u_i+v_i)+w_i=u_i+(v_i+w_i),$$
$$u_i+0=u_i,\quad u_i-u_i=0,\quad (a+b)u_i=au_i+bu_i,$$
$$ (ab)u_i=a(bu_i),\quad 1u_i=u_i$$

を使えば、残る7法則も得られます。
:::

### 6.2 span の閉性と系の証明

:::proof 係数の整理
全係数を零にすれば $0=\sum_i0v_i\in W$ です。$u=\sum_i a_iv_i$、$w=\sum_i b_iv_i$ と書けば

$$u+w=\sum_{i=1}^k(a_i+b_i)v_i\in W,\qquad cu=\sum_{i=1}^k(ca_i)v_i\in W.$$

いずれの新しい係数も実数なので、再び同じベクトルの線形結合です。

系については、各 $w_j$ を $w_j=\sum_{i=1}^k d_{i,j}v_i$ と表して代入します。

$$\sum_{j=1}^m c_jw_j=\sum_{j=1}^m\sum_{i=1}^k c_jd_{i,j}v_i=\sum_{i=1}^k\left(\sum_{j=1}^m c_jd_{i,j}\right)v_i\in W.$$

有限和の順序を入れ替え、同じ $v_i$ の係数をまとめただけです。平面内の矢印を何度組み合わせても、その平面から出ないことの代数的な説明になっています。
:::

### 6.3 平面を張る条件：十分性

:::proof $ad-bc\ne0$ なら平面全体を張る
$D=ad-bc\ne0$ とおき、任意の $(x,y)^{\top}$ を取ります。$ac_1+bc_2=x$ と $cc_1+dc_2=y$ を考え、第1式の $d$ 倍から第2式の $b$ 倍を引くと $Dc_1=dx-by$。第2式の $a$ 倍から第1式の $c$ 倍を引くと $Dc_2=-cx+ay$ です。したがって定理の係数が候補になります。

これを代入して

$$ac_1+bc_2=\frac{adx-aby-bcx+aby}{D}=\frac{Dx}{D}=x,$$
$$cc_1+dc_2=\frac{cdx-bcy-cdx+ady}{D}=\frac{Dy}{D}=y.$$

任意の点を実際に表せたので $\mathbb R^2\subset\operatorname{span}\{u,v\}$ です。逆の包含は $u,v\in\mathbb R^2$ より明らかです。また、どの解も先の消去式を満たすため、係数は一意です。
:::

### 6.4 平面を張る条件：必要性

[▶ 後編 2:13 から見る](video:linear_algebra_01_2@2:13)

:::proof 対偶を場合分けして示す
$ad-bc=0$ と仮定して、平面全体を張れないことを示します。

まず $u=0$ なら $\operatorname{span}\{u,v\}=\operatorname{span}\{v\}$ は原点だけか直線なので $\mathbb R^2$ ではありません。

次に $u\ne0$ とします。$a\ne0$ なら $ad=bc$ より $d=(b/a)c$、従って $v=(b/a)u$ です。$a=0$ の場合は $c\ne0$ で、$bc=0$ から $b=0$ となり $v=(d/c)u$ です。どちらも $v=tu$ と書けるので $\operatorname{span}\{u,v\}=\operatorname{span}\{u\}$ です。

この直線に含まれない点も確認します。$(-c,a)^{\top}$ が $su$ に等しいと仮定すると $-c=sa$、$a=sc$。それぞれに $a,c$ を掛けて足せば $s(a^2+c^2)=0$ です。$u\ne0$ なので $a^2+c^2>0$、従って $s=0$。すると $a=c=0$ となって矛盾します。よって直線は平面全体ではありません。対偶が示され、必要性も証明できました。
:::

:::warning 零かもしれない成分で割らない
$ad-bc=0$ から直ちに $v=(b/a)u$ と書くと、$a=0$ の場合を落とします。零ベクトルと、どの成分が非零かを先に場合分けします。
:::

## 7. 図解・グラフ

### 7.1 成分と矢印の和

:::figure{src="figures/arrows.svg" alt="原点からのベクトルと、矢印をつないで得られる和"} 図1：成分を足すことと矢印をつなぐこと
$u=(3,2)^{\top}$、$v=(-1,1)^{\top}$ の和は $(2,3)^{\top}$。破線は $v$ を $u$ の先へ平行移動したものです。矢印の始点を動かしても、移動量としての成分は同じです。
:::

### 7.2 実数係数で平面を埋める

:::figure{src="figures/span_grid.svg" alt="非平行な2本が作る斜めの格子と平行な2本が作る直線の比較"} 図2：非平行と平行の違い
左の $u=(2,1)^{\top}$、$v=(1,2)^{\top}$ では $ad-bc=3$。整数係数の格子点を実数係数に広げると平面を覆います。図の有限の描画範囲が span の境界なのではありません。右の $(1,2)^{\top}$ と $(2,4)^{\top}$ では $ad-bc=0$、到達できるのは直線 $y=2x$ だけです。
:::

### 7.3 空間で2本が張る平面

[▶ 後編 3:51 から見る](video:linear_algebra_01_2@3:51)

:::figure{src="figures/plane.svg" alt="2本のベクトルが張る原点を通る平面 z=x+y"} 図3：空間の2方向が作る平面
$(1,0,1)^{\top}$ と $(0,1,1)^{\top}$ の線形結合は $(s,t,s+t)^{\top}$。平面 $x+y-z=0$ の一部を描いています。集合が平面全体と一致することは、問3で両方向から証明します。
:::

$\mathbb R^3$ の2本が同じ原点を通る直線上になければ、その span は原点を通る平面です。同一直線上で少なくとも一方が非零なら直線、両方零なら $\{0\}$ です。片方が零でも他方が非零なら直線になります。

:::warning 原点を通ることは不可欠
平面 $z=1$ は原点を含みません。どの span も零ベクトルを含むので、この平面はどんなベクトルの組の span にもなりません。「平面なら何でも span」とは言えません。
:::

## 8. 応用例：連立一次方程式を係数探しとして読む

[▶ 前編 9:18 から見る](video:linear_algebra_01_1@9:18)

$b\in\operatorname{span}\{v_1,\ldots,v_k\}$ であることは、$x_1v_1+\cdots+x_kv_k=b$ を満たす実数係数があることと同値です。成分を比較すれば、$n$ 本の方程式、$k$ 個の未知数の連立一次方程式になります。

例えば

$$x_1\begin{pmatrix}1\\2\end{pmatrix}+x_2\begin{pmatrix}3\\1\end{pmatrix}=\begin{pmatrix}5\\5\end{pmatrix}\quad\Longleftrightarrow\quad\begin{cases}x_1+3x_2=5,\\2x_1+x_2=5.\end{cases}$$

解は $x_1=2,x_2=1$ です。行列を列の束として読むと、同じ式は

$$\begin{pmatrix}1&3\\2&1\end{pmatrix}\begin{pmatrix}2\\1\end{pmatrix}=\begin{pmatrix}5\\5\end{pmatrix}$$

となります。左の行列の列を、右の係数に従って足すという意味です。この読み方は次回の「連立一次方程式と掃き出し法」の出発点になります。

力の合成や、2種類の材料の成分を合計する問題も同じ形です。ただし材料の量のように係数を非負に制限する応用では、実数係数すべてを許す span より到達範囲が狭くなる場合があります。

:::code{lang="python" title="SymPy で列ベクトルの線形結合を確認する"}
```python
import sympy as sp
A = sp.Matrix([[1, 3], [2, 1]])
b = sp.Matrix([5, 5])
coeff = A.LUsolve(b)
print(coeff)             # Matrix([[2], [1]])
print(A * coeff == b)    # True
```
:::

## 9. 演習問題と解答

[▶ 後編 5:08 から見る](video:linear_algebra_01_2@5:08)

最初の3問は講義の確認問題、問4〜7は本教材の補充問題です。計算後には、成分で代入して確かめましょう。

:::exercise{id="q1"} 問1（講義）：線形結合の係数
$u=(1,2)^{\top}$、$v=(3,1)^{\top}$ の線形結合で $b=(5,5)^{\top}$ を表せ。

:::solution
[▶ 後編 5:47 から見る](video:linear_algebra_01_2@5:47)

$c_1+3c_2=5$、$2c_1+c_2=5$ です。第2式から $c_2=5-2c_1$ として代入すると、$c_1+15-6c_1=5$、$-5c_1=-10$。従って $c_1=2$、$c_2=1$ です。

$$2\begin{pmatrix}1\\2\end{pmatrix}+\begin{pmatrix}3\\1\end{pmatrix}=\begin{pmatrix}2+3\\4+1\end{pmatrix}=\begin{pmatrix}5\\5\end{pmatrix}.$$

$ad-bc=1-6=-5\ne0$ なので係数は一意です。
:::
:::

:::exercise{id="q2"} 問2（講義）：表せないことを示す
$(1,2)^{\top}$ と $(2,4)^{\top}$ の線形結合で $(1,0)^{\top}$ を表せないことを示せ。

:::solution
[▶ 後編 6:38 から見る](video:linear_algebra_01_2@6:38)

表せるとすると $c_1+2c_2=1$、$2c_1+4c_2=0$。第1式の2倍によれば第2式の左辺は2にも等しく、$2=0$ となって矛盾します。図形的にも span は $y=2x$ で、$(1,0)$ は $0\ne2\cdot1$ よりその直線の外です。
:::
:::

:::exercise{id="q3"} 問3（講義）：張る平面の方程式
$\mathbb R^3$ の $v_1=(1,0,1)^{\top}$、$v_2=(0,1,1)^{\top}$ の張る空間を $x,y,z$ の方程式で表せ。両方向の包含を示すこと。

:::solution
[▶ 後編 7:26 から見る](video:linear_algebra_01_2@7:26)

任意の線形結合は

$$s\begin{pmatrix}1\\0\\1\end{pmatrix}+t\begin{pmatrix}0\\1\\1\end{pmatrix}=\begin{pmatrix}s\\t\\s+t\end{pmatrix}$$

なので $x+y-z=0$ を満たします。逆にこの方程式を満たす任意の $(x,y,z)^{\top}$ は、$z=x+y$ より

$$\begin{pmatrix}x\\y\\z\end{pmatrix}=\begin{pmatrix}x\\y\\x+y\end{pmatrix}=xv_1+yv_2$$

と書けます。よって答えは平面 $\{(x,y,z)^{\top}\mid x+y-z=0\}$ です。
:::
:::

:::exercise{id="q4"} 問4（自作）：列の線形結合として行列を計算
次の積を計算し、2本の列ベクトルの線形結合としても書け。

$$\begin{pmatrix}2&1\\1&2\end{pmatrix}\begin{pmatrix}-1\\3\end{pmatrix}.$$

:::solution
答えは $(1,5)^{\top}$ です。

$$-\begin{pmatrix}2\\1\end{pmatrix}+3\begin{pmatrix}1\\2\end{pmatrix}=\begin{pmatrix}-2+3\\-1+6\end{pmatrix}=\begin{pmatrix}1\\5\end{pmatrix}.$$

係数が負でも線形結合です。
:::
:::

:::exercise{id="q5"} 問5（自作）：生成するベクトルを入れ替える
任意の $u,v\in\mathbb R^n$ に対して $\operatorname{span}\{u,v\}=\operatorname{span}\{u,u+v\}$ を証明せよ。

:::solution
一方の線形結合は $\alpha u+\beta(u+v)=(\alpha+\beta)u+\beta v$ なので左側の集合に入ります。逆に $au+bv=(a-b)u+b(u+v)$ なので右側の集合に入ります。両包含によって等号が成立します。ベクトルの組が違っても、張る空間は同じになり得ます。
:::
:::

:::exercise{id="q6"} 問6（自作）：原点を通らない平面
平面 $x+y-z=1$ は何本かのベクトルの span として表せるか。理由も述べよ。

:::solution
表せません。原点を代入すると左辺は0であり、1にはなりません。どの span も零ベクトルを含むので、原点を含まないこの平面とは一致しません。
:::
:::

:::exercise{id="q7"} 問7（自作）：退化する場合を分類する
$u=(0,0)^{\top}$、$v=(0,2)^{\top}$ の張る空間を求めよ。また、$v$ も零に変えた場合はどうなるか。

:::solution
$\alpha u+\beta v=(0,2\beta)^{\top}$ で、$2\beta$ は実数全体を動くので答えは $y$ 軸、すなわち $\{(0,t)^{\top}\mid t\in\mathbb R\}$ です。両方零なら線形結合も常に零で、span は $\{0\}$ です。
:::
:::

## 10. 関連する知識ノード

- 線型代数の教材：次回 [第02回 連立一次方程式と掃き出し法](text:la_02_gaussian_elimination)。
- 前提：[平面ベクトルと内積](node:mc_plane_vectors)、[位置ベクトルとベクトル方程式](node:mc_vector_figures)、[空間ベクトルと図形](node:mc_space_vectors)。
- 本章：[ベクトル・線形結合と連立一次方程式](node:la_vectors_linear_systems)。次回「連立一次方程式と掃き出し法」へ、このノードからつながります。
- この先：[ベクトル空間・基底・次元](node:vector_space_basis)。原点を含み演算で閉じるという性質を、より一般的な対象で捉え直します。

[▶ 後編 8:54 から見る](video:linear_algebra_01_2@8:54)

:::note まとめ
和とスカラー倍は成分ごとに定義され、それらを組み合わせたものが線形結合です。線形結合全体の集合 span は零を含み、和とスカラー倍で閉じます。$\mathbb R^2$ の2本 $(a,c)^{\top}$、$(b,d)^{\top}$ が平面全体を張る条件は $ad-bc\ne0$。特定のベクトルが span に入るかは、係数を未知数とする連立一次方程式が解をもつかという問いです。
:::
