第12回は「大学微分積分」シリーズの最終回であり、これまでに積み上げてきた1変数・多変数の微分積分を2つの大きな柱――**パラメータ付き積分（積分記号下の微分）**と**常微分方程式の入口**――によって統合し、さらに全12回の体系と大学発展5シリーズへの接続を1枚の地図にまとめます。

積分の中に別の変数（パラメータ）$t$ が入った関数 $F(t) = \int_a^b f(x, t)\,dx$ をそのまま $t$ で微分できれば、原始関数が初等関数で書けない定積分・広義積分も鮮やかに計算できます。実際、この道具によって [第05回：広義積分・ガンマ関数・ベータ関数](text:calc_05_improper_integral) で保留にしていた**ディリクレ積分** $\int_0^\infty \frac{\sin x}{x}\,dx = \frac{\pi}{2}$ の約束を完全に回収できます。さらに「パラメータ微分で常微分方程式を立て、初期値問題として解く」手法によってガウス関数のフーリエ変換に相当する積分 $J(t) = \int_0^\infty e^{-x^2}\cos(2tx)\,dx$ を一挙に求め、大学微分積分全12回の到達点と次の学びへの道標を確立します。

## 1. 学習目的

- 有界閉長方形上のパラメータ付き積分 $F(t) = \int_a^b f(x, t)\,dx$ の**連続性**と**積分記号下の微分**（ライプニッツの積分公式）の仮定・証明・限界（反例）を理解する。
- 積分の上端・下端 $a(t), b(t)$ も動く一般のライプニッツ則を、多変数の連鎖律と微分積分学の基本定理から導出し使いこなす。
- 広義積分に対する**優関数（支配収束型）の条件**を確認した上で、第05回の宿題であったディリクレ積分 $\int_0^\infty \frac{\sin x}{x}\,dx = \frac{\pi}{2}$ や $\int_0^1 \frac{x^a - 1}{\log x}\,dx = \log(a+1)$ を厳密に計算できるようになる。
- 1階常微分方程式の**初期値問題**における解の存在・一意性（**リプシッツ条件**と反例 $y' = y^{2/3}$）を理解し、**変数分離形**と**1階線形常微分方程式**（積分因子）を確実に解けるようになる。
- パラメータ微分・常微分方程式・ガウス積分を合体させて $J(t) = \int_0^\infty e^{-x^2}\cos(2tx)\,dx = \frac{\sqrt{\pi}}{2}e^{-t^2}$ を導出し、微分積分全12回と大学発展5シリーズ（線型代数・複素関数・フーリエ解析・ベクトル解析・物理）のつながりを見渡す。

## 2. 前提知識

本回はシリーズ全体の総まとめとして、第01回〜第11回のほぼすべての道具を総動員します。特に次の知識が直接の土台になります。

- **一様連続性と平均値の定理**（[第02回：連続関数・平均値の定理・ロピタル](text:calc_02_continuity_mvt)）：有界閉集合上の連続関数は一様連続であること、および1変数の平均値の定理。定理1・定理2の証明と、リプシッツ条件の十分条件の導出に使います。
- **微分積分学の基本定理と部分積分**（[第04回：リーマン積分と微積分の基本定理](text:calc_04_riemann_integral)）：積分の端点微分の基礎、および $I'(t) = -\int_0^\infty e^{-tx}\sin x\,dx$ や尾の評価 $2/R$、総合例 $J'(t) = -2t J(t)$ の導出に使います。
- **広義積分の収束判定とディリクレ積分**（[第05回：広義積分・ガンマ関数・ベータ関数](text:calc_05_improper_integral)）：条件収束する $\int_0^\infty \frac{\sin x}{x}\,dx$ の収束証明と「値は $\frac{\pi}{2}$ だが計算は第12回で回収する」という約束。
- **一様収束と極限交換**（[第06回：級数・一様収束・べき級数](text:calc_06_series)）：関数列の極限と積分の交換条件、および「尖った山が動く反例」 $n x e^{-nx^2}$ との構造的対応。
- **多変数の連鎖律**（[第08回：連鎖律・高次偏微分・多変数テイラー](text:calc_08_chain_rule_taylor)）：端点も動くライプニッツ則の導出に使います。
- **重積分の変数変換とガウス積分**（[第11回：重積分の変数変換（ヤコビアン）](text:calc_11_change_of_variables)）：$\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}$ を総合例 $J(t)$ の初期値 $J(0)$ に用います。

## 3. 具体例

理論の細部に入る前に、「パラメータ微分」「端点も動くライプニッツ則」「変数分離形」「1階線形」の4つの典型例で計算の手触りをつかみましょう。

:::example 例1：積分記号下の微分 $F(t) = \int_0^1 \frac{\sin(tx)}{x}\,dx$
被積分関数 $f(x, t) = \frac{\sin(tx)}{x}$（ただし $x = 0$ では極限値 $f(0, t) = t$ で補完）は、任意の有界閉長方形 $[0, 1] \times [-M, M]$ 上で連続であり、
$$
\frac{\partial f}{\partial t}(x, t) = \cos(tx)
$$
も連続です（$x = 0$ でも $\frac{\partial f}{\partial t}(0, t) = 1 = \cos 0$ で連続）。したがって積分記号下で $t$ 微分でき、
$$
F'(t) = \int_0^1 \cos(tx)\,dx = \left[\frac{\sin(tx)}{t}\right]_0^1 = \frac{\sin t}{t} \qquad (t \neq 0), \qquad F'(0) = \int_0^1 1\,dx = 1
$$
が得られます。

**別解（変数変換＋基本定理による検算）**：$t \neq 0$ で $u = tx$ と置換すると $F(t) = \int_0^t \frac{\sin u}{u}\,du$ となるため、微分積分学の基本定理から直ちに $F'(t) = \frac{\sin t}{t}$ と一致します。さらに $F'(t) = 0$ となる最初の正の点は $t = \pi$ であり、$F$ は $t = \pi$ で極大値 $F(\pi) = \mathrm{Si}(\pi) \approx 1.852$ をとります。

[▶ 12a前編 3:33 から見る](video:calculus_12a_1@3:33)
:::

:::example 例2：端点も動く積分 $G(t) = \int_0^t \sin(tx)\,dx$（$t > 0$）
被積分関数にも積分の上端にも $t$ が現れます。まず**直接積分してから微分**すると、
$$
G(t) = \left[-\frac{\cos(tx)}{t}\right]_{x=0}^{x=t} = \frac{1 - \cos(t^2)}{t}
$$
より、商の微分公式から
$$
G'(t) = \frac{2t\sin(t^2) \cdot t - (1 - \cos(t^2))}{t^2} = 2\sin(t^2) - \frac{1 - \cos(t^2)}{t^2}
$$
となります。一方、後述の**ライプニッツ則**（定理3）を使うと、上端項と積分内微分の和として
$$
G'(t) = \sin(t \cdot t)\cdot 1 - \sin(0)\cdot 0 + \int_0^t x\cos(tx)\,dx
$$
となり、第2項を部分積分すると
$$
\int_0^t x\cos(tx)\,dx = \left[x\frac{\sin(tx)}{t}\right]_0^t - \int_0^t \frac{\sin(tx)}{t}\,dx = \sin(t^2) - \frac{1 - \cos(t^2)}{t^2}
$$
なので、合算して $G'(t) = 2\sin(t^2) - \frac{1 - \cos(t^2)}{t^2}$ が厳密に一致します。たとえば $t = 1$ では $G(1) = 1 - \cos 1 \approx 0.460$、$G'(1) = 2\sin 1 - (1 - \cos 1) \approx 1.223$ です。

[▶ 12a前編 8:12 から見る](video:calculus_12a_1@8:12)
:::

:::example 例3：変数分離形の初期値問題 $y' = xy,\ y(0) = 1$
まず定数解 $y \equiv 0$ は $y(0) = 1$ を満たさないので除外されます。$y \neq 0$ で両辺を $y$ で割ると
$$
\frac{1}{y}\frac{dy}{dx} = x \implies \int \frac{dy}{y} = \int x\,dx \implies \log |y| = \frac{x^2}{2} + C_1
$$
ゆえに $y = C e^{x^2/2}$（$C = \pm e^{C_1}$、定数解 $y \equiv 0$ も含めると $C \in \mathbb{R}$ 全体）。初期条件 $y(0) = 1$ より $C = 1$ が定まり、唯一の解
$$
y(x) = e^{x^2/2}
$$
を得ます。$x = 1$ では $y(1) = \sqrt{e} \approx 1.649$、傾き $y'(1) = 1 \cdot \sqrt{e} = \sqrt{e}$ となって方程式 $y' = xy$ と整合します。同じ方程式でも初期条件を $y(0) = 0$ に変えると解は $y(x) \equiv 0$ ただ1つに定まり、$C \neq 0$ の解曲線と決して交わりません。

[▶ 12b前編 5:00 から見る](video:calculus_12b_1@5:00)
:::

:::example 例4：1階線形常微分方程式の初期値問題 $y' + y = x,\ y(0) = 0$
左辺が $(e^x y)'$ という積の微分になるように、**積分因子** $\mu(x) = e^{\int 1\,dx} = e^x$ を両辺に掛けます。
$$
e^x y' + e^x y = x e^x \iff (e^x y)' = x e^x
$$
両辺を積分すると、部分積分 $\int x e^x\,dx = x e^x - e^x + C$ より
$$
e^x y = (x - 1)e^x + C \implies y(x) = x - 1 + C e^{-x}
$$
初期条件 $y(0) = 0$ より $-1 + C = 0 \implies C = 1$ なので、
$$
y(x) = x - 1 + e^{-x}
$$
を得ます。$x = 1$ では $y(1) = e^{-1} \approx 0.368$、$y'(1) = 1 - e^{-1} \approx 0.632$ で $y'(1) + y(1) = 1 = x$ を満たします。また $x \to 0$ 付近でテイラー展開すると $y(x) = \frac{x^2}{2} - \frac{x^3}{6} + \cdots$ となり、原点で $x$ 軸に接しながら立ち上がります。

[▶ 12b中編 1:50 から見る](video:calculus_12b_2@1:50)
:::

## 4. 定義・基本概念

### 4.1 パラメータ付き積分

:::definition パラメータ付き積分
2変数関数 $f(x, t)$ が長方形 $R = [a, b] \times [c, d]$（あるいは広義積分では $[a, \infty) \times I$ など）上で定義され、各 $t$ に対して $x \mapsto f(x, t)$ が可積分であるとき、積分値として定まる $t$ の関数
$$
F(t) = \int_a^b f(x, t)\,dx
$$
を**パラメータ付き積分**（またはパラメータを含む定積分）といい、$t$ を**パラメータ**（助変数）と呼ぶ。
:::

パラメータ $t$ は積分のあいだ定数のように振る舞いますが、積分を済ませた後に $t$ を動かすことで新しい関数 $F(t)$ が生まれます。その際「$\lim_{t \to t_0}$ や $\frac{d}{dt}$ を積分記号 $\int_a^b$ の中に入れてよいか」が核心問題になります（第06回の一様収束における極限と積分の交換の連続版です）。

### 4.2 常微分方程式・初期値問題・リプシッツ条件

:::definition 1階常微分方程式と初期値問題
未知関数 $y(x)$ とその1階導関数 $y'(x)$ の関係式
$$
y' = F(x, y)
$$
を（正規形の）**1階常微分方程式**（ODE: Ordinary Differential Equation）という。1つの微分方程式は積分定数を含む無限個の解（**一般解**）をもつため、点 $(x_0, y_0)$ を通る条件
$$
y(x_0) = y_0
$$
を付け加えた組
$$
\begin{cases} y' = F(x, y), \\ y(x_0) = y_0 \end{cases}
$$
を**初期値問題**（コーシー問題）と呼び、これを満たす解を**特殊解**という。
:::

幾何学的には、$y' = F(x, y)$ は $xy$ 平面の各点 $(x, y)$ に傾き $F(x, y)$ の小さな線分（**方向場**）を配置したものであり、初期値問題の解とは点 $(x_0, y_0)$ から出発してその方向場に接し続ける曲線（解曲線）です。

[▶ 12b前編 0:22 から見る](video:calculus_12b_1@0:22)

:::definition $y$ に関するリプシッツ条件
長方形領域 $D = [x_0 - \alpha, x_0 + \alpha] \times [y_0 - \beta, y_0 + \beta]$ 上で定義された関数 $F(x, y)$ に対し、ある定数 $L \ge 0$ が存在して、任意の $(x, y_1), (x, y_2) \in D$ に対して
$$
|F(x, y_1) - F(x, y_2)| \le L |y_1 - y_2|
$$
が成り立つとき、$F$ は $D$ 上で **$y$ に関してリプシッツ連続である**（または**リプシッツ条件**を満たす）という。
:::

:::note 実用的な十分条件（偏微分の連続性）
$\frac{\partial F}{\partial y}$ が有界閉長方形 $D$ 上で連続ならば、有界閉集合上の連続関数は最大値をもつため $L = \max_{(x, y) \in D} \left|\frac{\partial F}{\partial y}(x, y)\right| < \infty$ とおけます。平均値の定理から $|F(x, y_1) - F(x, y_2)| = \left|\frac{\partial F}{\partial y}(x, \eta)\right| |y_1 - y_2| \le L|y_1 - y_2|$ が従うので、$F$ は自動的にリプシッツ条件を満たします。たとえば $F(x, y) = xy$ は $\frac{\partial F}{\partial y} = x$ なので、$|x| \le 2$ の範囲では $L = 2$ でリプシッツ連続です。
:::

## 5. 定理・公式

### 5.1 パラメータ付き積分の連続性・微分・ライプニッツ則

:::theorem 定理1：パラメータ付き積分の連続性
$f(x, t)$ が有界閉長方形 $R = [a, b] \times [c, d]$ 上で連続ならば、
$$
F(t) = \int_a^b f(x, t)\,dx
$$
は $[c, d]$ 上で連続である。すなわち任意の $t_0 \in [c, d]$ に対し
$$
\lim_{t \to t_0} \int_a^b f(x, t)\,dx = \int_a^b f(x, t_0)\,dx.
$$
:::

[▶ 12a前編 0:51 から見る](video:calculus_12a_1@0:51)

:::theorem 定理2：積分記号下の微分（有界区間）
$f(x, t)$ と偏導関数 $\frac{\partial f}{\partial t}(x, t)$ がともに有界閉長方形 $R = [a, b] \times [c, d]$ 上で連続ならば、$F(t) = \int_a^b f(x, t)\,dx$ は $[c, d]$ 上で $C^1$ 級であり、
$$
F'(t) = \frac{d}{dt} \int_a^b f(x, t)\,dx = \int_a^b \frac{\partial f}{\partial t}(x, t)\,dx
$$
が成り立つ。
:::

[▶ 12a前編 2:01 から見る](video:calculus_12a_1@2:01)

:::warning 仮定「$\partial f/\partial t$ が連続」を外した反例
有界閉正方形 $[0, 1]^2$ 上で
$$
f(x, t) = \begin{cases} \dfrac{x^3}{t} e^{-x^2/t} & (t > 0), \\ 0 & (t = 0) \end{cases}
$$
と定義します。$u = x^2/t \ge 0$ とおくと $u e^{-u} \le e^{-1}$ なので $|f(x, t)| = x \cdot u e^{-u} \le \frac{x}{e}$ となり、$f$ 自体は $[0, 1]^2$ 上で連続です。ここで $\varphi(t) = \int_0^1 f(x, t)\,dx$ を置換 $u = x^2/t$（$x\,dx = \frac{t}{2}\,du$）で直接計算すると、$t > 0$ で
$$
\varphi(t) = \frac{t}{2} \int_0^{1/t} u e^{-u}\,du = \frac{t}{2}\left(1 - \left(1 + \frac{1}{t}\right)e^{-1/t}\right)
$$
となり、$\varphi(0) = 0$ と合わせて右微分係数は
$$
\varphi'_+(0) = \lim_{t \to +0} \frac{\varphi(t)}{t} = \frac{1}{2}
$$
です。ところが各 $x \in [0, 1]$ を固定して $t \to +0$ の偏微分を計算すると、$e^{-x^2/t}$ が $t$ のどんな負べきよりも速く $0$ へ収束するため $\frac{\partial f}{\partial t}(x, 0) = 0$ となり、
$$
\int_0^1 \frac{\partial f}{\partial t}(x, 0)\,dx = 0 \neq \frac{1}{2} = \varphi'_+(0)
$$
と**微分と積分の交換が破綻**します。原因は
$$
\frac{\partial f}{\partial t}(x, t) = \frac{x^3}{t^2}\left(\frac{x^2}{t} - 1\right)e^{-x^2/t} \qquad (t > 0)
$$
が曲線 $x^2 = 2t$ 上で $\frac{\partial f}{\partial t}(\sqrt{2t}, t) = \frac{4 e^{-2}}{\sqrt{2t}} \to +\infty$ と発散し、$(0, 0)$ 付近で連続性（および有界性）を失うことにあります。これは第06回で見た反例 $f_n(x) = n x e^{-nx^2}$ の「尖った山が原点へ吸い込まれながら面積を残す」現象とまったく同じ構造です。

[▶ 12a前編 5:05 から見る](video:calculus_12a_1@5:05)
:::

:::theorem 定理3：ライプニッツの積分公式（端点も動く場合）
$f(x, t)$ と $\frac{\partial f}{\partial t}(x, t)$ が十分広い長方形上で連続であり、$a(t), b(t)$ が $C^1$ 級関数であるとき、
$$
\frac{d}{dt} \int_{a(t)}^{b(t)} f(x, t)\,dx = f(b(t), t)\,b'(t) - f(a(t), t)\,a'(t) + \int_{a(t)}^{b(t)} \frac{\partial f}{\partial t}(x, t)\,dx.
$$
:::

[▶ 12a前編 6:51 から見る](video:calculus_12a_1@6:51)

:::theorem 定理4：広義積分の積分記号下の微分（優関数条件）
$I \subset \mathbb{R}$ を区間とし、$f(x, t)$ と $\frac{\partial f}{\partial t}(x, t)$ が $[a, \infty) \times I$ 上で連続であるとする。各 $t \in I$ に対して広義積分 $F(t) = \int_a^\infty f(x, t)\,dx$ が収束し、さらに $t$ に依存しない非負の可積分関数 $g(x)$（**優関数**）が存在して、すべての $(x, t) \in [a, \infty) \times I$ で
$$
\left|\frac{\partial f}{\partial t}(x, t)\right| \le g(x), \qquad \int_a^\infty g(x)\,dx < \infty
$$
を満たすならば、$F(t)$ は $I$ 上で微分可能であり、
$$
F'(t) = \int_a^\infty \frac{\partial f}{\partial t}(x, t)\,dx
$$
が成り立つ（下端・上端の特異点をもつ広義積分、たとえば $\int_0^1$ についても同様に $\int_0^1 g(x)\,dx < \infty$ の形で成り立つ）。
:::

[▶ 12a後編 0:20 から見る](video:calculus_12a_2@0:20)

### 5.2 常微分方程式の存在・一意性と2大基本解法

:::theorem 定理5：初期値問題の局所的存在と一意性（ピカール–リンデレーフの定理）
$F(x, y)$ が長方形 $D = [x_0 - \alpha, x_0 + \alpha] \times [y_0 - \beta, y_0 + \beta]$ 上で連続であり、かつ $D$ 上で $y$ に関してリプシッツ条件を満たすとする。このとき十分小さな $h > 0$ が存在して、区間 $[x_0 - h, x_0 + h]$ 上に初期値問題
$$
y' = F(x, y), \qquad y(x_0) = y_0
$$
の解 $y(x)$ が**ただ1つ存在する**。
:::

この定理の系として、リプシッツ条件を満たす領域内では**異なる2本の解曲線は決して交わらない**（もし1点で交われば、その点を初期値とする解が一意なので2本は一致してしまう）という重要な幾何学的性質が得られます。本回では証明は行わず（関数空間の縮小写像原理・ピカール反復法は解析学の発展講義で扱います）、**なぜリプシッツ条件が不可欠か**を反例で確認します。

:::warning リプシッツ条件を外すと一意性が崩れる反例：$y' = y^{2/3},\ y(0) = 0$
$F(x, y) = y^{2/3}$ は全平面で連続ですが、$y = 0$ 付近で
$$
\frac{|F(x, y) - F(x, 0)|}{|y - 0|} = \frac{|y|^{2/3}}{|y|} = |y|^{-1/3} \xrightarrow{y \to 0} +\infty
$$
となります（$y = 10^{-6}$ で比は $100$、$y = 10^{-9}$ で $1000$ となり、どんな定数 $L$ でも押さえられません）。そのため初期値問題 $y' = y^{2/3},\ y(0) = 0$ は、定数解 $y(x) \equiv 0$ や $y(x) = \frac{x^3}{27}$ だけでなく、任意の $c \ge 0$ に対して
$$
y_c(x) = \begin{cases} 0 & (x < c), \\ \dfrac{(x - c)^3}{27} & (x \ge c) \end{cases}
$$
という**無限個の解**をもちます。たとえば $c = 1$ の解は $x = 1$ で $y_1(1) = y_1'(1) = 0$ と滑らかに分岐し、$x = 4$ で $y_1(4) = \frac{27}{27} = 1$、$y_1'(4) = \frac{3 \cdot 9}{27} = 1 = y_1(4)^{2/3}$ を満たします。

[▶ 12b前編 1:57 から見る](video:calculus_12b_1@1:57)
:::

:::theorem 定理6：変数分離形の解法
$g(x), h(y)$ が連続な**変数分離形**常微分方程式
$$
y' = g(x)h(y)
$$
の解は次の2手順で求める。

1. **定数解のチェック**：$h(y_0) = 0$ を満たす定数 $y_0$ に対し、定数関数 $y(x) \equiv y_0$ は解である（割り算の前に必ず拾い上げる。たとえばロジスティック方程式 $y' = y(1 - y)$ は定数解 $y \equiv 0, 1$ をもつ）。
2. **$h(y) \neq 0$ での変数分離**：両辺を $h(y)$ で割って積分する：
$$
\int \frac{dy}{h(y)} = \int g(x)\,dx + C.
$$
:::

[▶ 12b前編 3:53 から見る](video:calculus_12b_1@3:53)

:::theorem 定理7：1階線形常微分方程式と積分因子
$P(x), Q(x)$ が区間 $I$ 上で連続な**1階線形常微分方程式**
$$
y' + P(x)y = Q(x)
$$
に対し、**積分因子**を
$$
\mu(x) = \exp\left(\int P(x)\,dx\right)
$$
とおくと $\mu'(x) = \mu(x)P(x)$ となるため、方程式は
$$
\frac{d}{dx}\bigl(\mu(x)y(x)\bigr) = \mu(x)Q(x)
$$
と同値になり、一般解は
$$
y(x) = \frac{1}{\mu(x)}\left(\int \mu(x)Q(x)\,dx + C\right)
$$
で与えられる。
:::

[▶ 12b中編 0:12 から見る](video:calculus_12b_2@0:12)

## 6. 導出・証明

ここではパラメータ付き積分の3定理（定理1〜3）の証明と、第05回からの最大の宿題であった**ディリクレ積分 $\int_0^\infty \frac{\sin x}{x}\,dx = \frac{\pi}{2}$ の完全証明**、さらに $J(a) = \int_0^1 \frac{x^a - 1}{\log x}\,dx = \log(a+1)$ の導出を順に確かめます。

:::proof 定理1（連続性）と定理2（積分記号下の微分）の証明
**定理1の証明**：$f$ は有界閉長方形 $R = [a, b] \times [c, d]$ 上で連続なので、ハイネ–カントールの定理により $R$ 上で**一様連続**である。任意の $\varepsilon > 0$ に対し、$|t - t_0| < \delta \implies |f(x, t) - f(x, t_0)| < \frac{\varepsilon}{b - a}$（すべての $x \in [a, b]$ で一様）となる $\delta > 0$ がとれる。したがって $|t - t_0| < \delta$ のとき
$$
|F(t) - F(t_0)| \le \int_a^b |f(x, t) - f(x, t_0)|\,dx \le (b - a)\cdot \frac{\varepsilon}{b - a} = \varepsilon.
$$
ゆえに $F$ は $[c, d]$ 上で連続である。

**定理2の証明**：$t \in [c, d]$ を固定し、$t + h \in [c, d]$（$h \neq 0$）とする。差分商に $t$ についての**平均値の定理**を適用すると、各 $x \in [a, b]$ に対して $t$ と $t + h$ の間に $\theta_x \in (0, 1)$ が存在して
$$
\frac{f(x, t + h) - f(x, t)}{h} = \frac{\partial f}{\partial t}(x, t + \theta_x h)
$$
となる。$\frac{\partial f}{\partial t}$ は有界閉長方形 $R$ 上で連続だから一様連続であり、任意の $\varepsilon > 0$ に対して $|h| < \delta$ ならばすべての $x \in [a, b]$ で $\left|\frac{\partial f}{\partial t}(x, t + \theta_x h) - \frac{\partial f}{\partial t}(x, t)\right| < \frac{\varepsilon}{b - a}$ となる $\delta > 0$ がとれる。ゆえに $|h| < \delta$ で
$$
\left|\frac{F(t + h) - F(t)}{h} - \int_a^b \frac{\partial f}{\partial t}(x, t)\,dx\right| \le \int_a^b \left|\frac{\partial f}{\partial t}(x, t + \theta_x h) - \frac{\partial f}{\partial t}(x, t)\right|\,dx \le \varepsilon.
$$
$h \to 0$ として $F'(t) = \int_a^b \frac{\partial f}{\partial t}(x, t)\,dx$ を得る。さらに定理1を $\frac{\partial f}{\partial t}$ に適用すれば $F'$ の連続性も従う。
:::

:::proof 定理3（ライプニッツの積分公式）の導出
3変数関数 $H(u, v, w) = \int_u^v f(x, w)\,dx$ を定義すると、求める関数は合成関数 $H(a(t), b(t), t)$ である。各偏導関数は微分積分学の基本定理と定理2より
$$
\frac{\partial H}{\partial u} = -f(u, w), \qquad \frac{\partial H}{\partial v} = f(v, w), \qquad \frac{\partial H}{\partial w} = \int_u^v \frac{\partial f}{\partial w}(x, w)\,dx
$$
となり、いずれも連続である。したがって多変数の連鎖律（第08回）により
$$
\frac{d}{dt} H(a(t), b(t), t) = \frac{\partial H}{\partial u} a'(t) + \frac{\partial H}{\partial v} b'(t) + \frac{\partial H}{\partial w} \cdot 1 = f(b(t), t)\,b'(t) - f(a(t), t)\,a'(t) + \int_{a(t)}^{b(t)} \frac{\partial f}{\partial t}(x, t)\,dx
$$
が直ちに従う。
:::

:::proof ディリクレ積分 $\int_0^\infty \frac{\sin x}{x}\,dx = \frac{\pi}{2}$ の完全証明（第05回の約束を回収）
[第05回：広義積分・ガンマ関数・ベータ関数](text:calc_05_improper_integral) で条件収束することだけを示して値を保留していたディリクレ積分を、パラメータ $t \ge 0$ を導入した
$$
I(t) = \int_0^\infty e^{-tx}\frac{\sin x}{x}\,dx \qquad (t \ge 0)
$$
によって求めます。証明は4段階で完結します。

**ステップ1（優関数による $t > 0$ での微分）**：任意の $\delta > 0$ を固定し、$t \ge \delta$ の範囲で考える。被積分関数 $f(x, t) = e^{-tx}\frac{\sin x}{x}$ の偏導関数は
$$
\frac{\partial f}{\partial t}(x, t) = -e^{-tx}\sin x
$$
であり、$t \ge \delta$ において優関数評価
$$
\left|\frac{\partial f}{\partial t}(x, t)\right| = e^{-tx}|\sin x| \le e^{-\delta x}, \qquad \int_0^\infty e^{-\delta x}\,dx = \frac{1}{\delta} < \infty
$$
を満たす。よって定理4より $t > 0$ で積分記号下の微分が正当化され、
$$
I'(t) = -\int_0^\infty e^{-tx}\sin x\,dx.
$$
$K = \int_0^\infty e^{-tx}\sin x\,dx$ に部分積分を2回施すと、
$$
K = \left[-\frac{e^{-tx}}{t}\sin x\right]_0^\infty + \frac{1}{t}\int_0^\infty e^{-tx}\cos x\,dx = \frac{1}{t}\left(\left[-\frac{e^{-tx}}{t}\cos x\right]_0^\infty - \frac{1}{t}\int_0^\infty e^{-tx}\sin x\,dx\right) = \frac{1}{t^2} - \frac{K}{t^2}
$$
より $\left(1 + \frac{1}{t^2}\right)K = \frac{1}{t^2} \implies K = \frac{1}{1 + t^2}$ となる。したがって
$$
I'(t) = -\frac{1}{1 + t^2} \qquad (t > 0).
$$

**ステップ2（積分と定数決定）**：両辺を $t$ で積分すると、ある定数 $C$ に対して
$$
I(t) = C - \arctan t \qquad (t > 0).
$$
ここで $|\sin x / x| \le 1$ なので、$t > 0$ に対して
$$
|I(t)| \le \int_0^\infty e^{-tx}\left|\frac{\sin x}{x}\right|\,dx \le \int_0^\infty e^{-tx}\,dx = \frac{1}{t} \xrightarrow{t \to \infty} 0.
$$
一方、$\lim_{t \to \infty}(C - \arctan t) = C - \frac{\pi}{2}$ なので $C = \frac{\pi}{2}$ と決定され、
$$
I(t) = \frac{\pi}{2} - \arctan t \qquad (t > 0)
$$
を得る。たとえば $t = 1$ では $I(1) = \frac{\pi}{2} - \frac{\pi}{4} = \frac{\pi}{4} \approx 0.785$ である。

**ステップ3（一様な尾の評価 $2/R$）**：$t = 0$ の値 $I(0)$ を $I(0) = \lim_{t \to +0} I(t)$ で取り出すには、$I(t)$ が $t = 0$ で右連続であることを示す必要がある（$t = 0$ では $|\sin x / x|$ の広義積分が発散し優関数がとれないため、ここは慎重な議論が必須）。

$R > 0$ を任意にとり、$g(x) = \frac{e^{-tx}}{x}$（$x > 0$）とおく。任意の $t \ge 0$ に対して $g(x) > 0$ かつ
$$
g'(x) = -\frac{e^{-tx}(tx + 1)}{x^2} < 0
$$
なので $g$ は単調減少である。任意の $S > R$ に対し部分積分すると
$$
\int_R^S g(x)\sin x\,dx = \bigl[-g(x)\cos x\bigr]_R^S + \int_R^S g'(x)\cos x\,dx.
$$
$|\cos x| \le 1$ と $g'(x) < 0$ より $|g'(x)| = -g'(x)$ だから、
$$
\left|\int_R^S g(x)\sin x\,dx\right| \le g(S) + g(R) + \int_R^S \bigl(-g'(x)\bigr)\,dx = g(S) + g(R) + \bigl(g(R) - g(S)\bigr) = 2g(R) = \frac{2e^{-tR}}{R} \le \frac{2}{R}.
$$
$S \to \infty$ として、**すべての $t \ge 0$ について一様に**
$$
\left|\int_R^\infty e^{-tx}\frac{\sin x}{x}\,dx\right| \le \frac{2}{R}
$$
が成り立つ。

**ステップ4（$\varepsilon/3$ 論法による $t \to +0$ の連続性と結論）**：任意の $\varepsilon > 0$ に対し、$\frac{2}{R} < \frac{\varepsilon}{3}$ となる $R > 0$ を1つ固定する。すると任意の $t \ge 0$ で
$$
|I(t) - I(0)| \le \left|\int_0^R (e^{-tx} - 1)\frac{\sin x}{x}\,dx\right| + \left|\int_R^\infty e^{-tx}\frac{\sin x}{x}\,dx\right| + \left|\int_R^\infty \frac{\sin x}{x}\,dx\right| \le \left|\int_0^R (e^{-tx} - 1)\frac{\sin x}{x}\,dx\right| + \frac{2\varepsilon}{3}.
$$
右辺第1項は有界閉区間 $[0, R]$ 上のパラメータ付き積分なので、定理1により $t \to +0$ で $0$ に収束する。よって十分小さな $t > 0$ に対して第1項は $\frac{\varepsilon}{3}$ 未満となり、$|I(t) - I(0)| < \varepsilon$ を得る。以上より $I(t)$ は $t = 0$ で右連続であり、
$$
\int_0^\infty \frac{\sin x}{x}\,dx = I(0) = \lim_{t \to +0}\left(\frac{\pi}{2} - \arctan t\right) = \frac{\pi}{2} \approx 1.571
$$
が完全に証明された。
:::

[▶ 12a後編 2:21 から見る](video:calculus_12a_2@2:21)

:::proof 応用例 $J(a) = \int_0^1 \frac{x^a - 1}{\log x}\,dx = \log(a + 1)$（$a > -1$）の導出
任意の $\delta > 0$ に対し $a \ge -1 + \delta$ の範囲を考える。$f(x, a) = \frac{x^a - 1}{\log x}$ を $a$ で偏微分すると $x^a = e^{a \log x}$ より $\frac{\partial}{\partial a}(x^a) = x^a \log x$ なので、分母の $\log x$ がきれいに約分されて
$$
\frac{\partial f}{\partial a}(x, a) = x^a
$$
となる。$x \in (0, 1]$ かつ $a \ge -1 + \delta$ では $0 < x^a \le x^{-1 + \delta}$ であり、$\int_0^1 x^{-1+\delta}\,dx = \frac{1}{\delta} < \infty$ という優関数をもつ。したがって定理4より
$$
J'(a) = \int_0^1 x^a\,dx = \frac{1}{a + 1} \qquad (a > -1).
$$
積分して $J(a) = \log(a + 1) + C$ を得る。ここで $a = 0$ を代入すると分子 $x^0 - 1 = 0$ より $J(0) = 0$ なので $C = 0$ が決まり、
$$
J(a) = \log(a + 1) \qquad (a > -1)
$$
が従う。特に $a = 1$ では $\int_0^1 \frac{x - 1}{\log x}\,dx = \log 2 \approx 0.693$ となる（$[0, 1]$ を4等分して中点則 $x = 0.125, 0.375, 0.625, 0.875$ で数値確認しても約 $0.698$ となりよく一致する）。
:::

[▶ 12a後編 4:32 から見る](video:calculus_12a_2@4:32)

## 7. 図解・グラフ

本回の4つの核心トピックを視覚的に整理します。

:::figure{src="figures/dirichlet_and_counterexample.svg" alt="左：ディリクレ積分 I(t) = pi/2 - arctan(t) と上界 1/t のグラフ、右：反例 f=(x^3/t)exp(-x^2/t) の偏導関数が t->+0 で原点付近に尖った山を作る様子"}
**図1：ディリクレ積分 $I(t)$ の減衰と、仮定を外した反例の偏導関数。** 左図では $I(t)$ が $1/t$ に押さえられて $t \to \infty$ で $0$ へ減衰し、$t \to +0$ で $\pi/2$ へ滑らかに着地する様子が分かります。右図では $t$ を小さくすると $\frac{\partial f}{\partial t}$ の正のピークが $x^2 \approx 2t$ 付近で鋭く高くなり、極限で面積 $1/2$ が原点に「逃げる」構造が一目で分かります。
:::

:::figure{src="figures/ode_uniqueness_and_field.svg" alt="左：y'=xy の方向場と一意な解曲線群 y=C exp(x^2/2)、右：リプシッツ条件を満たさない y'=y^(2/3), y(0)=0 で解が無限に分岐する様子"}
**図2：解の一意性（左）と一意性の破綻（右）。** 左の $y' = xy$ はリプシッツ連続なので、$y \equiv 0$（赤破線）を境に解曲線は互いに決して交わりません。右の $y' = y^{2/3}$ は $y = 0$ でリプシッツ条件が崩れるため、同じ初期点 $(0, 0)$ から出発しても任意の時刻 $c \ge 0$ で $x$ 軸から離陸する無限個の解が生じます。
:::

:::figure{src="figures/gaussian_fourier_and_linear_ode.svg" alt="左：総合例 J(t) = (sqrt(pi)/2) exp(-t^2) のグラフと t=1 における接線、右：1階線形方程式 y'+y=x の解曲線群と漸近線 y=x-1"}
**図3：総合例 $J(t)$（左）と1階線形方程式 $y' + y = x$（右）。** 左図ではガウス関数の余弦変換が再びガウス関数 $\frac{\sqrt{\pi}}{2}e^{-t^2}$ になること、$t = 1$ での値 $J(1) \approx 0.326$ と接線の傾き $J'(1) = -2J(1) \approx -0.652$ が確認できます。右図では $y' + y = x$ のどの初期値から出発した解も $x \to \infty$ で漸近線 $y = x - 1$ へ指数的に収束し、$y(0) = 0$ の解が原点付近で $x^2/2$ に接する様子が見えます。
:::

:::figure{src="figures/calculus_series_map.svg" alt="大学微分積分 全12回の学習フロー、回収された3つの約束（05->11, 07->11, 05->12）、および大学発展5シリーズへの接続地図"}
**図4：大学微分積分 全12回の総地図と5つの発展シリーズ。** 1変数（第01〜06回）と多変数（第07〜11回）が第12回で統合され、保留されていた3つの約束がすべて回収された上で、線型代数・複素関数・フーリエ解析・ベクトル解析・物理へと接続する全体像を示しています。
:::

## 8. 応用例

### 8.1 総合例：パラメータ微分 × 常微分方程式 × ガウス積分

本回の2つの柱（パラメータ微分と常微分方程式）と、第11回の主役（ガウス積分）を一気に合体させるのが次の積分です。これはフーリエ解析における「ガウス関数のフーリエ変換は再びガウス関数になる」という最重要公式そのものです。

:::example 総合例：$J(t) = \int_0^\infty e^{-x^2}\cos(2tx)\,dx = \frac{\sqrt{\pi}}{2}e^{-t^2}$
被積分関数 $f(x, t) = e^{-x^2}\cos(2tx)$ の偏導関数は $\frac{\partial f}{\partial t} = -2x e^{-x^2}\sin(2tx)$ であり、すべての $t \in \mathbb{R}$ に対して優関数評価
$$
\left|\frac{\partial f}{\partial t}(x, t)\right| \le 2x e^{-x^2}, \qquad \int_0^\infty 2x e^{-x^2}\,dx = \bigl[-e^{-x^2}\bigr]_0^\infty = 1 < \infty
$$
を満たすため、定理4より $t \in \mathbb{R}$ 全体で微分可能です。ここで $-2x e^{-x^2} = (e^{-x^2})'$ に着目して部分積分を行うと、境界項 $\bigl[e^{-x^2}\sin(2tx)\bigr]_0^\infty = 0$ が消えて
$$
J'(t) = \int_0^\infty (e^{-x^2})'\sin(2tx)\,dx = -\int_0^\infty e^{-x^2}\cdot 2t\cos(2tx)\,dx = -2t J(t)
$$
という**常微分方程式**が立ち上がります！

これは変数分離形かつ1階線形方程式 $J'(t) + 2t J(t) = 0$ です。積分因子 $\mu(t) = e^{t^2}$ を掛ければ $(e^{t^2}J(t))' = 0$ となるので、定数 $C$ を用いて $J(t) = C e^{-t^2}$ と解けます（変数分離で $J \equiv 0$ と合わせて解いても同じです）。初期値 $t = 0$ は第11回のガウス積分より
$$
J(0) = \int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2} \approx 0.886
$$
なので $C = \frac{\sqrt{\pi}}{2}$ が決まり、
$$
J(t) = \frac{\sqrt{\pi}}{2}e^{-t^2}
$$
が得られます。たとえば $t = 1$ では $J(1) = \frac{\sqrt{\pi}}{2e} \approx 0.326$、傾き $J'(1) = -2J(1) \approx -0.652$ です。

**発展検算（2階微分 $J''(0)$）**：両辺をもう1度 $t$ で微分すると（優関数 $4x^2 e^{-x^2}$ も可積分）、
$$
J''(t) = -4\int_0^\infty x^2 e^{-x^2}\cos(2tx)\,dx = \frac{\sqrt{\pi}}{2}(4t^2 - 2)e^{-t^2}.
$$
$t = 0$ を代入して $-4\int_0^\infty x^2 e^{-x^2}\,dx = -\sqrt{\pi}$ となるため、
$$
\int_0^\infty x^2 e^{-x^2}\,dx = \frac{\sqrt{\pi}}{4} \approx 0.443
$$
が一瞬で得られます（部分積分 $\int_0^\infty x \cdot (x e^{-x^2})\,dx = \frac{1}{2}\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{4}$ とも完全に一致します）。

[▶ 12b中編 3:36 から見る](video:calculus_12b_2@3:36) ／ [▶ 12b中編 6:36 から見る](video:calculus_12b_2@6:36)
:::

### 8.2 大学微分積分 全12回の地図と5つの発展シリーズ

全12回で築いた論理の連鎖と、途中で保留した「3つの約束」の回収を1枚の表にまとめます。

| 回 | テーマ（テキストへのリンク） | 核となる概念・道具 | 約束の回収・次への接続 |
|---|---|---|---|
| 第01回 | [実数の連続性と数列の極限](text:calc_01_real_numbers) | 上限公理・$\varepsilon$-$N$・単調収束・ボルツァーノ–ワイエルシュトラス | 解析学の土台 |
| 第02回 | [連続関数・平均値の定理・ロピタル](text:calc_02_continuity_mvt) | $\varepsilon$-$\delta$・一様連続性・最大値定理・平均値の定理 | 第04回可積分性・第12回定理1・2 |
| 第03回 | [テイラー展開と剰余項](text:calc_03_taylor) | ラグランジュ剰余・マクローリン展開・誤差評価 | 第06回べき級数・第08回多変数テイラー |
| 第04回 | [リーマン積分と微積分の基本定理](text:calc_04_riemann_integral) | ダルブー和・微積分の基本定理・置換と部分積分 | 第10回重積分・第12回ライプニッツ則 |
| 第05回 | [広義積分・ガンマ関数・ベータ関数](text:calc_05_improper_integral) | 広義積分の収束・$\Gamma, B$・ガウス積分・ディリクレ積分 | **約束①②→第11回**、**約束③→第12回** |
| 第06回 | [級数・一様収束・べき級数](text:calc_06_series) | M判定法・一様収束と極限交換・収束半径 | 第12回パラメータ微分の連続版 |
| 第07回 | [多変数関数の連続・偏微分・全微分](text:calc_07_total_differential) | 偏微分・全微分・ヤコビ行列 $J$・接平面 | **約束 $\det J = r$ →第11回** |
| 第08回 | [連鎖律・高次偏微分・多変数テイラー](text:calc_08_chain_rule_taylor) | 連鎖律・シュワルツの定理・ヘッセ行列 | 第09回極値判定・第12回定理3 |
| 第09回 | [極値問題・陰関数定理・ラグランジュ乗数法](text:calc_09_extrema_lagrange) | ヘッセ判定・陰関数定理・条件付き極値 | 線型代数（二次形式）・最適化 |
| 第10回 | [重積分と累次積分（フビニ）](text:calc_10_multiple_integral) | 2重積分・ジョルダン測度 0・フビニの定理 | 第11回変数変換・ベクトル解析 |
| 第11回 | [重積分の変数変換（ヤコビアン）](text:calc_11_change_of_variables) | ヤコビ行列式 $|\det J|$・極座標・球座標 | **ガウス積分 & $B=\Gamma\Gamma/\Gamma$・$\det J=r$ を回収** |
| 第12回 | 本回（パラメータ付き積分・ODE入口・地図） | 積分記号下の微分・優関数・ODE存在一意・変数分離・1階線形 | **ディリクレ積分 $\pi/2$ を回収**・5シリーズへ |

[▶ 12b後編 0:10 から見る](video:calculus_12b_3@0:10)

さらに本シリーズで手に入れた道具は、大学数学・物理の次の5つの発展シリーズへ直結しています。

1. **線型代数**（第07・09・11回 → [行列・線型写像](node:linear_algebra_matrix)、[固有値・二次形式](node:eigen_quadratic_form)）：全微分のヤコビ行列、極値判定のヘッセ行列と固有値、変数変換の行列式 $|\det J|$。
2. **複素関数論**（第03・06・12回 → [複素関数](node:complex_analysis)、[テイラー展開と一致の定理](node:complex_taylor_identity)）：実べき級数から複素べき級数へ拡張し、ディリクレ積分などを留数定理でさらに見通しよく計算する世界。
3. **フーリエ解析**（第05・06・12回 → [フーリエ解析](node:fourier_analysis)、[フーリエ変換](node:fourier_transform)、[複素フーリエ級数とパーセバルの等式](node:complex_fourier_parseval)）：本回の総合例 $J(t) = \int_0^\infty e^{-x^2}\cos(2tx)\,dx$ はガウス関数のフーリエ変換、演習問6の $\int_0^\infty (\sin x/x)^2\,dx = \pi/2$ はパーセバルの等式と直結します。
4. **ベクトル解析**（第07・10・11回 → [ベクトル解析](node:vector_analysis)、[ガウスの発散定理](node:gauss_divergence_theorem)）：重積分と変数変換が線積分・面積分・ストークス／ガウスの定理へ統合されます。
5. **物理（力学・電磁気・相対論）**（第03・08・12回 → [特殊相対性理論](node:special_relativity)）：自然法則のほとんどは微分方程式で書かれ、その解法・近似展開・変数変換が本シリーズの直接の応用先です。

[▶ 12b後編 2:14 から見る](video:calculus_12b_3@2:14) ／ [▶ 12b後編 8:07 から見る](video:calculus_12b_3@8:07)

### 8.3 Python（SymPy）によるパラメータ積分と常微分方程式の検算

SymPy を使うと、パラメータ付き積分の微分・広義積分・常微分方程式の初期値問題を一貫して記号検証できます。

:::code{lang="python" title="SymPy によるパラメータ積分と1階 ODE の記号検算"}
```python
import sympy as sp

x, t, a = sp.symbols("x t a", real=True)
t_pos = sp.Symbol("t_pos", positive=True)
a_pos = sp.Symbol("a_pos", positive=True)

# 1. ディリクレ積分 I(t) = int_0^oo exp(-t*x) * sin(x)/x dx
I_prime = -sp.integrate(sp.exp(-t_pos * x) * sp.sin(x), (x, 0, sp.oo))
I_t = sp.pi / 2 - sp.atan(t_pos)
print("I'(t) =", sp.simplify(I_prime), " == d/dt(pi/2 - atan t):", sp.simplify(sp.diff(I_t, t_pos) - I_prime) == 0)
print("Dirichlet I(0) =", sp.limit(I_t, t_pos, 0, "+"))

# 2. 総合例 J(t) = int_0^oo exp(-x^2) * cos(2*t*x) dx
J = sp.Function("J")
ode_J = sp.Eq(sp.diff(J(t), t), -2 * t * J(t))
sol_J = sp.dsolve(ode_J, J(t), ics={J(0): sp.sqrt(sp.pi) / 2})
print("J(t) =", sol_J.rhs)
print("J''(0)/(-4) =", sp.simplify(sp.diff(sol_J.rhs, t, 2).subs(t, 0) / (-4)))

# 3. 1階線形 ODE: y' + y = x, y(0) = 0
y = sp.Function("y")
sol_lin = sp.dsolve(sp.Eq(sp.diff(y(x), x) + y(x), x), y(x), ics={y(0): 0})
print("y(x) =", sol_lin.rhs)

# 4. フララーニ積分 K(a) = int_0^oo (exp(-x) - exp(-a*x))/x dx = log(a)
K_prime = sp.integrate(sp.exp(-a_pos * x), (x, 0, sp.oo))
print("K'(a) =", K_prime, "=> K(a) = log(a)")
```
:::

## 9. 演習問題と解答

講義の確認問題6問（第12a回から3問、第12b回から3問）と、理解をさらに深める自作応用問題2問の計8問に取り組みましょう。

[▶ 12a後編 5:48 から見る](video:calculus_12a_2@5:48) ／ [▶ 12b後編 3:38 から見る](video:calculus_12b_3@3:38)

:::exercise{id="q1"} 問1（第12a回確認問題①・積分記号下の微分）
次の微分係数を求めよ：
$$
\left.\frac{d}{dt} \int_0^1 e^{t x^2}\,dx\right|_{t=0}.
$$

:::solution
$f(x, t) = e^{t x^2}$ と $\frac{\partial f}{\partial t}(x, t) = x^2 e^{t x^2}$ は $[0, 1] \times [-1, 1]$ 上で連続なので、定理2により積分記号下で微分できます：
$$
\frac{d}{dt}\int_0^1 e^{tx^2}\,dx = \int_0^1 x^2 e^{tx^2}\,dx.
$$
$t = 0$ を代入すると
$$
\left.\frac{d}{dt}\int_0^1 e^{tx^2}\,dx\right|_{t=0} = \int_0^1 x^2 \cdot 1\,dx = \left[\frac{x^3}{3}\right]_0^1 = \frac{1}{3}.
$$
**検算（テイラー展開）**：$e^{tx^2} = 1 + t x^2 + \frac{t^2 x^4}{2} + \cdots$ を $[0, 1]$ で項別積分すると $1 + \frac{t}{3} + \frac{t^2}{10} + \cdots$ となり、$t$ の1次の係数 $\frac{1}{3}$ が一致します。

[▶ 12a後編 6:39 から見る](video:calculus_12a_2@6:39)
:::
:::

:::exercise{id="q2"} 問2（第12a回確認問題②・広義積分の反復パラメータ微分）
$t > 0$ に対して $\int_0^\infty e^{-tx}\,dx = \frac{1}{t}$ が成り立つことを用いて、両辺を $t$ で2回微分することにより
$$
\int_0^\infty x^2 e^{-tx}\,dx = \frac{2}{t^3} \qquad (t > 0)
$$
を示せ（優関数条件の確認も含めること）。

:::solution
任意の $\delta > 0$ を固定して $t \ge \delta$ で考えます。$f(x, t) = e^{-tx}$ に対し
$$
\left|\frac{\partial f}{\partial t}\right| = x e^{-tx} \le x e^{-\delta x}, \qquad \left|\frac{\partial^2 f}{\partial t^2}\right| = x^2 e^{-tx} \le x^2 e^{-\delta x}
$$
であり、どちらも $[0, \infty)$ 上で広義積分可能（それぞれ $\frac{1}{\delta^2}, \frac{2}{\delta^3} < \infty$）なので、定理4を2回適用できます。

1回目の微分：
$$
-\int_0^\infty x e^{-tx}\,dx = \frac{d}{dt}\left(\frac{1}{t}\right) = -\frac{1}{t^2} \implies \int_0^\infty x e^{-tx}\,dx = \frac{1}{t^2}.
$$
2回目の微分：
$$
\int_0^\infty x^2 e^{-tx}\,dx = \frac{d^2}{dt^2}\left(\frac{1}{t}\right) = \frac{2}{t^3}.
$$
**検算と発展**：$t = 1$ を代入すると $\int_0^\infty x^2 e^{-x}\,dx = 2 = 2! = \Gamma(3)$ となり第05回のガンマ関数と一致します。同様に $n$ 回微分すれば $\int_0^\infty x^n e^{-tx}\,dx = \frac{n!}{t^{n+1}}$ が得られます。

[▶ 12a後編 6:39 から見る](video:calculus_12a_2@6:39)
:::
:::

:::exercise{id="q3"} 問3（第12a回確認問題③・ライプニッツの積分公式）
$t > 1$ に対して
$$
F(t) = \int_t^{t^2} \log x\,dx
$$
とおくとき、$F'(t)$ を求め、さらに直接積分して検算せよ。

:::solution
被積分関数 $f(x, t) = \log x$ は $t$ を含まないので $\frac{\partial f}{\partial t} = 0$ です。$a(t) = t$（$a'(t) = 1$）、$b(t) = t^2$（$b'(t) = 2t$）として定理3（ライプニッツ則）を適用すると、
$$
F'(t) = (\log t^2)\cdot 2t - (\log t)\cdot 1 + 0 = 4t\log t - \log t = (4t - 1)\log t.
$$
**検算（直接積分）**：$\int \log x\,dx = x\log x - x$ より
$$
F(t) = (t^2 \log t^2 - t^2) - (t\log t - t) = (2t^2 - t)\log t - t^2 + t.
$$
これを $t$ で微分すると
$$
F'(t) = (4t - 1)\log t + (2t^2 - t)\cdot\frac{1}{t} - 2t + 1 = (4t - 1)\log t + (2t - 1) - 2t + 1 = (4t - 1)\log t
$$
となり完全に一致します。たとえば $t = 2$ では $F'(2) = 7\log 2 \approx 4.852$ です。

[▶ 12a後編 7:59 から見る](video:calculus_12a_2@7:59)
:::
:::

:::exercise{id="q4"} 問4（第12b回確認問題①・変数分離形と有限時刻爆発）
次の初期値問題を解き、解の最大定義域を求めよ：
$$
y' = y^2, \qquad y(0) = 1.
$$

:::solution
定数解 $y \equiv 0$ は $y(0) = 1$ を満たしません。$y \neq 0$ で変数分離すると
$$
\frac{1}{y^2}\frac{dy}{dx} = 1 \implies -\frac{1}{y} = x + C \implies y(x) = -\frac{1}{x + C}.
$$
初期条件 $y(0) = 1$ より $-\frac{1}{C} = 1 \implies C = -1$ なので、
$$
y(x) = \frac{1}{1 - x}.
$$
$x \to 1 - 0$ で $y(x) \to +\infty$ と発散するため、初期点 $x = 0$ を含む最大の定義区間は **$(-\infty, 1)$（$x < 1$）** です。実際 $x = 0.5$ で $y = 2$、$x = 0.9$ で $y = 10$、$x = 0.99$ で $y = 100$ と有限時刻 $x = 1$ で爆発します。$F(x, y) = y^2$ は全平面で滑らかでも解が全実数に延長できるとは限らない（定理5は**局所的**存在定理である）ことを示す代表例です。

[▶ 12b後編 4:36 から見る](video:calculus_12b_3@4:36)
:::
:::

:::exercise{id="q5"} 問5（第12b回確認問題②・1階線形常微分方程式）
次の常微分方程式の一般解を求め、さらに初期条件 $y(0) = 0$ を満たす特殊解を求めよ：
$$
y' + 2y = e^{-x}.
$$

:::solution
$P(x) = 2$ なので積分因子は $\mu(x) = e^{\int 2\,dx} = e^{2x}$ です。両辺に $e^{2x}$ を掛けると
$$
e^{2x}y' + 2e^{2x}y = e^{2x}\cdot e^{-x} \iff (e^{2x}y)' = e^x.
$$
両辺を積分すると $e^{2x}y = e^x + C$ より、一般解は
$$
y(x) = e^{-x} + C e^{-2x} \qquad (C \in \mathbb{R})
$$
となります。**代入検算**：$y' + 2y = (-e^{-x} - 2Ce^{-2x}) + 2(e^{-x} + Ce^{-2x}) = e^{-x}$。

初期条件 $y(0) = 0$ を課すと $1 + C = 0 \implies C = -1$ なので、特殊解は $y(x) = e^{-x} - e^{-2x}$ です。

[▶ 12b後編 5:42 から見る](video:calculus_12b_3@5:42)
:::
:::

:::exercise{id="q6"} 問6（第12b回確認問題③・総合：sinc 二乗積分）
ディリクレ積分 $\int_0^\infty \frac{\sin x}{x}\,dx = \frac{\pi}{2}$ を用いて、次の広義積分の値を求めよ：
$$
\int_0^\infty \left(\frac{\sin x}{x}\right)^2 dx.
$$

:::solution
**収束性の確認**：被積分関数は非負であり、$[0, 1]$ で $\left(\frac{\sin x}{x}\right)^2 \le 1$、$[1, \infty)$ で $\left(\frac{\sin x}{x}\right)^2 \le \frac{1}{x^2}$ なので、
$$
0 \le \int_0^\infty \left(\frac{\sin x}{x}\right)^2 dx \le \int_0^1 1\,dx + \int_1^\infty \frac{1}{x^2}\,dx = 1 + 1 = 2 < \infty
$$
より絶対収束します（ディリクレ積分と違い $2$ 乗によって絶対収束に格上げされています）。

**計算（部分積分＋倍角公式＋置換）**：$\frac{1}{x^2} = \left(-\frac{1}{x}\right)'$ と見て部分積分を行うと、境界項 $\left[-\frac{\sin^2 x}{x}\right]_0^\infty$ は $x \to +0$ で $-\frac{\sin x}{x}\cdot \sin x \to 0$、$x \to \infty$ でも $0$ となるため消滅し、
$$
\int_0^\infty \frac{\sin^2 x}{x^2}\,dx = \int_0^\infty \frac{2\sin x \cos x}{x}\,dx = \int_0^\infty \frac{\sin(2x)}{x}\,dx.
$$
ここで $u = 2x$（$du = 2\,dx$、$\frac{dx}{x} = \frac{du}{u}$）と置換すると、
$$
\int_0^\infty \frac{\sin(2x)}{x}\,dx = \int_0^\infty \frac{\sin u}{u}\,du = \frac{\pi}{2} \approx 1.571.
$$
なお、この等式はフーリエ解析における矩形波（指示関数）に対する**パーセバルの等式**からも同じ $\frac{\pi}{2}$ として導かれます。

[▶ 12b後編 6:40 から見る](video:calculus_12b_3@6:40)
:::
:::

:::exercise{id="q7"} 問7（応用・パラメータ微分によるフララーニ積分）
$a > 0$ に対して
$$
K(a) = \int_0^\infty \frac{e^{-x} - e^{-ax}}{x}\,dx
$$
とおく。優関数条件を確認した上で $K'(a)$ を求め、$K(a) = \log a$（特に $K(2) = \log 2 \approx 0.693$）を示せ。

:::solution
被積分関数は $x \to +0$ で $\frac{(1 - x + \cdots) - (1 - ax + \cdots)}{x} \to a - 1$ と有限極限をもつため $x = 0$ は可除特異点であり、$x \to \infty$ では指数減衰するため任意の $a > 0$ で絶対収束します。

任意の $\delta > 0$ を固定して $a \ge \delta$ で考えると、偏導関数は
$$
\frac{\partial}{\partial a}\left(\frac{e^{-x} - e^{-ax}}{x}\right) = e^{-ax}
$$
となり、$0 < e^{-ax} \le e^{-\delta x}$ かつ $\int_0^\infty e^{-\delta x}\,dx = \frac{1}{\delta} < \infty$ という優関数をもちます。したがって定理4より
$$
K'(a) = \int_0^\infty e^{-ax}\,dx = \frac{1}{a} \qquad (a > 0).
$$
積分して $K(a) = \log a + C$ を得ます。$a = 1$ を代入すると分子が恒等的に $0$ なので $K(1) = 0$ となり、$C = 0$ が決定されます。よって
$$
K(a) = \log a \qquad (a > 0), \qquad K(2) = \log 2 \approx 0.693.
$$
:::
:::

:::exercise{id="q8"} 問8（応用・標準形への変形を伴う1階線形初期値問題）
$x > 0$ の範囲で次の初期値問題を解け：
$$
x y' + 2y = 4x^2, \qquad y(1) = 2.
$$

:::solution
$x > 0$ で両辺を $x$ で割り、1階線形の標準形に直します：
$$
y' + \frac{2}{x}y = 4x.
$$
$P(x) = \frac{2}{x}$ より積分因子は
$$
\mu(x) = \exp\left(\int \frac{2}{x}\,dx\right) = e^{2\log x} = x^2 \qquad (x > 0).
$$
標準形の両辺に $x^2$ を掛けると
$$
x^2 y' + 2x y = 4x^3 \iff (x^2 y)' = 4x^3.
$$
両辺を積分して $x^2 y = x^4 + C$ より、一般解は
$$
y(x) = x^2 + \frac{C}{x^2}.
$$
初期条件 $y(1) = 2$ より $1 + C = 2 \implies C = 1$ なので、求める特殊解は
$$
y(x) = x^2 + \frac{1}{x^2} \qquad (x > 0)
$$
です。**検算**：$x y' + 2y = x\left(2x - \frac{2}{x^3}\right) + 2\left(x^2 + \frac{1}{x^2}\right) = 4x^2$ かつ $y(1) = 2$（$y(2) = 4 + \frac{1}{4} = \frac{17}{4} = 4.25$）。
:::
:::

## 10. 関連する知識ノード

### 本回で扱う中心ノード

- [パラメータ付き積分（積分記号下の微分・ライプニッツ則）](node:parametric_integral)
- [常微分方程式の入口（存在・一意性・変数分離・1階線形）](node:ode_intro)
- [微分積分シリーズの地図](node:calculus_map)

### 本回を支える前提ノード（第01〜11回）

- [実数の連続性](node:real_number_completeness) ／ [連続関数](node:continuous_function) ／ [平均値の定理](node:mean_value_theorem) ／ [テイラーの定理](node:taylor_theorem)
- [リーマン積分](node:riemann_integral) ／ [広義積分](node:improper_integral) ／ [ガウス積分](node:gaussian_integral) ／ [ガンマ関数・ベータ関数](node:gamma_beta)
- [級数の収束](node:series_convergence) ／ [一様収束](node:uniform_convergence) ／ [べき級数](node:power_series)
- [全微分](node:total_differential) ／ [連鎖律と多変数テイラー](node:chain_rule_taylor) ／ [極値とラグランジュ乗数法](node:extrema_lagrange) ／ [重積分](node:multiple_integral) ／ [重積分の変数変換](node:change_of_variables)

### 大学発展5シリーズへの接続ノード

- **線型代数**：[行列と線型写像](node:linear_algebra_matrix) ／ [固有値と二次形式](node:eigen_quadratic_form)
- **複素関数論**：[複素関数](node:complex_analysis) ／ [複素テイラー展開と一致の定理](node:complex_taylor_identity)
- **フーリエ解析**：[フーリエ解析](node:fourier_analysis) ／ [フーリエ変換](node:fourier_transform) ／ [複素フーリエ級数とパーセバルの等式](node:complex_fourier_parseval)
- **ベクトル解析**：[ベクトル解析](node:vector_analysis) ／ [ガウスの発散定理](node:gauss_divergence_theorem)
- **物理学**：[特殊相対性理論](node:special_relativity)
