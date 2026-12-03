第03回で導いたマクローリン展開では、$\log(1 + x) = x - \frac{x^2}{2} + \frac{x^3}{3} - \cdots$ が負の領域 $-1 < x < 0$ でも成り立つかを残したままにしていました。また第02回で予告した「どこでも連続なのにどこでも微分不可能な関数」や、第04回で見たディリクレ関数が「積分可能な関数の極限」として現れる現象は、いずれも**関数を無限個足し合わせたり極限をとったりしたときに、連続性・積分・微分が保たれるか**という同じ根本問題に行き着きます。

このテキストでは、まず第05回の広義積分の離散版にあたる**数値級数の収束判定**（比較・比・根・ライプニッツ・絶対収束）を固め、続いて関数列・関数項級数の**各点収束と一様収束**の決定的な違いを $\sup$ ノルムで定式化します。そのうえで一様収束が連続性・項別積分・項別微分を保証することを証明し（交換できない反例も対比します）、最後に**べき級数と収束半径**の理論を確立して、$\log(1+x)$ と $\arctan x$ の展開までを 1 本の線で結びます。

## 1. 学習目的

このテキストを読み終えると、次のことができるようになります。

- 数値級数 $\sum a_n$ の収束を部分和の極限として定義し、必要条件 $a_n \to 0$、正項級数の**比較・比・根判定法**、交代級数の**ライプニッツ判定法**、**絶対収束と条件収束**を使い分けられる。
- 関数列の**各点収束**と**一様収束**（$\sup_{x \in I}|f_n(x) - f(x)| \to 0$）の違いを具体例（$x^n$ on $[0, 1]$ vs $[0, 1/2]$）で説明し、連続関数列の一様極限が連続であることを **$\varepsilon/3$ 論法**で証明できる。
- **ワイエルシュトラスの $M$ 判定法**を用いて関数項級数の一様収束を示し、**ワイエルシュトラスの至る所微分不可能な連続関数**の連続性を証明できる。
- **項別積分**・**項別微分**の定理の仮定（特に項別微分では導関数列 $f_n'$ の一様収束と 1 点での収束が必要であること）と、交換が破れる反例（$n x e^{-nx^2}$・ディリクレ関数・$\frac{\sin(nx)}{\sqrt{n}}$）を説明できる。
- **アーベルの補題**からべき級数の**収束半径 $R$** を導き、比の公式と**端点の個別判定**によって収束区間を決定し、内側の閉区間 $[-r, r]$（$r < R$）での一様収束と項別微分・項別積分を応用できる。

:::note 講義動画との対応
このテキストは全 4 本の講義動画（第06a回 前編・後編、第06b回 前編・後編）の内容を再構成しています。必要に応じて動画の該当箇所を開いてください。

- 第06a回 前編（数値級数の収束判定（比較・比・根・ライプニッツ・絶対／条件収束））：[▶ 06a前編 0:31 から見る](video:calculus_06a_1@0:31)
- 第06a回 後編（各点収束と一様収束・M 判定法・項別積分・項別微分・確認問題）：[▶ 06a後編 0:10 から見る](video:calculus_06a_2@0:10)
- 第06b回 前編（べき級数・アーベルの補題・収束半径・端点・内側の閉区間での一様収束）：[▶ 06b前編 0:25 から見る](video:calculus_06b_1@0:25)
- 第06b回 後編（べき級数の項別微分・項別積分・$\log(1+x)$ と $\arctan x$・確認問題）：[▶ 06b後編 0:17 から見る](video:calculus_06b_2@0:17)
:::

## 2. 前提知識

この単元では、第01回〜第05回で築いた 1 変数微積分の道具を総動員します。

- **単調有界数列の収束定理・ネイピア数 $e = \lim_{n \to \infty}(1 + 1/n)^n$・調和級数 $\sum 1/n$ の発散**（[実数の完備性](node:real_number_completeness)・[ボルツァーノ＝ワイエルシュトラスとコーシー列](node:bolzano_weierstrass_cauchy)）。
- **$\varepsilon$-$\delta$ 論法と連続性**（[ε-δ 論法](node:epsilon_delta)・[連続関数と微分の基本定理](text:calc_02_continuity_mvt)）：$\varepsilon/3$ 論法で直接使う。
- **マクローリン展開**（[テイラー展開とマクローリン展開](text:calc_03_taylor)）：$e^x, \sin x, \cos x, \log(1+x)$ の展開と、第03回中編で残した $-1 < x < 0$ の課題。
- **リーマン積分と微積分の基本定理**（[リーマン積分と微積分の基本定理](text:calc_04_riemann_integral)）：項別積分の評価と、項別微分を積分から導く証明に使う。
- **広義積分の比較判定・絶対収束・条件収束**（[広義積分](node:improper_integral)）：$\int_1^\infty f(x)\,dx$ の離散版が数値級数 $\sum a_n$ である。

## 3. 具体例：関数列の極限で連続性や積分が壊れるとき

数ではなく**関数の列** $\{f_n(x)\}$ の極限を考えると、高校までの直感に反する現象が次々と現れます。次の 2 つの具体例が、なぜ「ただの各点収束」では足りず「一様収束」が必要なのかを端的に示しています。

1. **連続関数の極限が不連続になる例（$f_n(x) = x^n$）**（[▶ 06a後編 0:10 から見る](video:calculus_06a_2@0:10)）：
   閉区間 $[0, 1]$ 上で各 $f_n(x) = x^n$ は滑らかな連続関数です。各点 $x$ を固定して $n \to \infty$ とすると、$0 \le x < 1$ では $x^n \to 0$、$x = 1$ では $1^n = 1$ なので、極限関数 $f(x)$ は $x = 1$ で $0$ から $1$ へ跳び、**不連続**になります。どれほど大きな $n$ をとっても $x$ を $1$ に近づければ $x^n$ は $1$ に近いままなので、区間全体の最大ズレは常に $\sup_{x \in [0, 1]}|x^n - f(x)| = 1$ のまま $0$ になりません。
   一方、区間を $[0, 1/2]$ に狭めると最大ズレは右端の $\sup_{x \in [0, 1/2]} |x^n - 0| = \frac{1}{2^n} \to 0$ となり、たとえば許容誤差 $\varepsilon = 0.01$ に対して $n = 7$（$\frac{1}{2^7} = \frac{1}{128} \approx 0.00781 < 0.01$）を選べば区間全体が一斉に $\varepsilon$ 帯へ収まります。
2. **面積が極限で消えない例（$f_n(x) = n x e^{-n x^2}$）**：
   閉区間 $[0, 1]$ 上で $f_n(0) = 0$、また $x > 0$ では指数減衰が勝って $n x e^{-nx^2} \to 0$ なので、各点極限は恒等的に $f(x) \equiv 0$（積分値は $0$）です。ところが置換 $u = nx^2$ で積分すると
   $$\int_0^1 n x e^{-nx^2}\,dx = \left[-\frac{1}{2}e^{-nx^2}\right]_0^1 = \frac{1 - e^{-n}}{2} \to \frac{1}{2} \ne 0.$$
   極大点 $x = \frac{1}{\sqrt{2n}}$ での頂点の高さが $\sqrt{\frac{n}{2e}} \to \infty$ へ突き抜けるため、面積 $\frac{1}{2}$ が高いトゲへ逃げて極限と積分の交換が破れるのです。

こうした崩壊を防ぐ統一的な枠組みが、§4 以降で定式化する**一様収束**と**べき級数**の理論です。

## 4. 定義・基本概念

### 4.1 数値級数・絶対収束・条件収束

:::definition 無限級数・部分和・絶対収束・条件収束
数列 $\{a_n\}_{n=1}^\infty$ に対し、第 $m$ **部分和**を $S_m = \sum_{n=1}^{m} a_n$ と定める。数列 $\{S_m\}$ が有限の実数 $S$ に収束するとき、無限級数 $\sum_{n=1}^\infty a_n$ は**収束する**といい、その和を $\sum_{n=1}^\infty a_n = S$ と書く。収束しないとき**発散する**という（[▶ 06a前編 0:31 から見る](video:calculus_06a_1@0:31)）。

- **絶対収束**（[▶ 06a前編 7:29 から見る](video:calculus_06a_1@7:29)）：$\sum_{n=1}^\infty |a_n|$ が収束するとき、$\sum_{n=1}^\infty a_n$ は**絶対収束する**という。
- **条件収束**：$\sum_{n=1}^\infty a_n$ は収束するが $\sum_{n=1}^\infty |a_n|$ が発散するとき、**条件収束する**という（代表例：交代調和級数 $\sum_{n=1}^\infty \frac{(-1)^{n+1}}{n} = \log 2$、第05回の広義積分 $\int_0^\infty \frac{\sin x}{x}\,dx$ の離散版）。
:::

### 4.2 関数列・関数項級数の各点収束と一様収束

:::definition 各点収束と一様収束（$\sup$ ノルム）
区間 $I$ 上の関数列 $\{f_n\}$ と関数 $f\colon I \to \mathbb{R}$ を考える。

1. **各点収束（pointwise convergence）**：各 $x \in I$ を固定したとき $\lim_{n \to \infty} f_n(x) = f(x)$ が成り立つこと：
   $$\forall x \in I,\ \forall \varepsilon > 0,\ \exists N = N(\varepsilon, x),\ \forall n \ge N:\ |f_n(x) - f(x)| < \varepsilon.$$
2. **一様収束（uniform convergence）**：番号 $N$ を $x \in I$ によらず共通にとれること：
   $$\forall \varepsilon > 0,\ \exists N = N(\varepsilon),\ \forall n \ge N,\ \forall x \in I:\ |f_n(x) - f(x)| < \varepsilon.$$
   これは $\sup$ ノルムで次と同値である：
   $$\lim_{n \to \infty} \sup_{x \in I} |f_n(x) - f(x)| = 0.$$
3. **関数項級数の一様収束**：部分和 $S_m(x) = \sum_{n=1}^{m} f_n(x)$ が $I$ 上で $S(x)$ に一様収束するとき、関数項級数 $\sum_{n=1}^\infty f_n(x)$ は $I$ 上で一様収束するという。
:::

### 4.3 べき級数と収束半径

:::definition べき級数と収束半径 $R$
係数数列 $\{a_n\}_{n=0}^\infty$ に対し、$\sum_{n=0}^{\infty} a_n x^n$（一般には中心 $c$ の $\sum_{n=0}^\infty a_n (x - c)^n$）を**べき級数（整級数）**という（[▶ 06b前編 0:25 から見る](video:calculus_06b_1@0:25)）。

後述のアーベルの補題（§5.3）により、収束する点 $x$ の絶対値の上限
$$R := \sup\Bigl\{|x| \ge 0 \;\Big|\; \sum_{n=0}^{\infty} a_n x^n \text{ が収束}\Bigr\} \in [0, \infty]$$
がただ 1 つ定まり、これを**収束半径**という（[▶ 06b前編 1:23 から見る](video:calculus_06b_1@1:23)）。$|x| < R$ ならば絶対収束、$|x| > R$ ならば発散し、端点 $x = \pm R$ の収束・発散は級数ごとに個別に判定する。
:::

## 5. 定理・公式

### 5.1 数値級数の収束判定法

:::theorem 収束の必要条件・絶対収束・正項級数と交代級数の判定法
1. **必要条件**：$\sum a_n$ が収束 $\implies \lim_{n \to \infty} a_n = 0$（対偶：$a_n \not\to 0 \implies$ 発散。逆は偽：調和級数 $\sum \frac{1}{n} = \infty$）。
2. **絶対収束 $\Rightarrow$ 収束**：$\sum |a_n| < \infty \implies \sum a_n$ は収束し、$\left|\sum_{n=1}^\infty a_n\right| \le \sum_{n=1}^\infty |a_n|$。
3. **比較判定法**（[▶ 06a前編 1:28 から見る](video:calculus_06a_1@1:28)）：十分大きな $n$ で $0 \le a_n \le b_n$ のとき、$\sum b_n$ 収束 $\Rightarrow \sum a_n$ 収束、$\sum a_n$ 発散 $\Rightarrow \sum b_n$ 発散。
4. **比判定法（ダランベール）**（[▶ 06a前編 3:17 から見る](video:calculus_06a_1@3:17)）：$a_n > 0$ で $\lim_{n \to \infty} \frac{a_{n+1}}{a_n} = r$ が存在するとき、$r < 1$ で収束、$r > 1$ で発散、$r = 1$ で**判定不能**。
5. **根判定法（コーシー）**：$a_n \ge 0$ で $\lim_{n \to \infty} \sqrt[n]{a_n} = r$ が存在するとき、同じく $r < 1$ で収束、$r > 1$ で発散、$r = 1$ で**判定不能**。
6. **交代級数のライプニッツ判定法**（[▶ 06a前編 6:00 から見る](video:calculus_06a_1@6:00)）：$b_1 \ge b_2 \ge \cdots \ge 0$ かつ $\lim_{n \to \infty} b_n = 0$ ならば、$\sum_{n=1}^\infty (-1)^{n+1} b_n$ は収束し、和 $S$ と部分和 $S_m$ について誤差評価 $|S - S_m| \le b_{m+1}$ が成り立つ。
:::

### 5.2 一様収束の判定と極限の交換定理

:::theorem ワイエルシュトラスの $M$ 判定法（優級数判定法）
区間 $I$ 上の関数列 $\{f_n\}$ に対し、正の定数列 $\{M_n\}$ が存在して
$$\forall x \in I,\ \forall n:\ |f_n(x)| \le M_n \qquad \text{かつ} \qquad \sum_{n=1}^{\infty} M_n < \infty$$
を満たすならば、関数項級数 $\sum_{n=1}^\infty f_n(x)$ は $I$ 上で**絶対収束かつ一様収束**する（[▶ 06a後編 2:48 から見る](video:calculus_06a_2@2:48)）。
:::

:::theorem 一様収束と連続性・項別積分・項別微分
1. **極限関数の連続性**（[▶ 06a後編 1:35 から見る](video:calculus_06a_2@1:35)）：区間 $I$ 上の連続関数列 $\{f_n\}$ が $f$ に一様収束すれば、$f$ も $I$ 上で連続である。
2. **極限と積分の交換（項別積分）**（[▶ 06a後編 5:20 から見る](video:calculus_06a_2@5:20)）：有界閉区間 $[a, b]$ 上の連続関数列 $\{f_n\}$ が $f$ に一様収束すれば、
   $$\lim_{n \to \infty} \int_a^b f_n(x)\,dx = \int_a^b f(x)\,dx.$$
   関数項級数 $\sum f_n$ が $[a, b]$ 上で一様収束すれば $\int_a^b \left(\sum_{n=1}^\infty f_n(x)\right)dx = \sum_{n=1}^\infty \int_a^b f_n(x)\,dx$。
3. **極限と微分の交換（項別微分）**（[▶ 06a後編 7:10 から見る](video:calculus_06a_2@7:10)）：有界閉区間 $[a, b]$ 上で、① 各 $f_n$ が $C^1$ 級、② **導関数列 $\{f_n'\}$** が $[a, b]$ 上である関数 $g$ に**一様収束**、③ ある 1 点 $c \in [a, b]$ で $\{f_n(c)\}$ が収束、の 3 条件が成り立つならば、$\{f_n\}$ 自身もある $C^1$ 級関数 $f$ に $[a, b]$ 上で一様収束し、
   $$f'(x) = g(x) = \lim_{n \to \infty} f_n'(x) \qquad (x \in [a, b]).$$
:::

### 5.3 べき級数の諸定理

:::theorem アーベルの補題・収束半径の公式・広義一様収束・項別微積分・アーベルの定理
べき級数 $f(x) = \sum_{n=0}^{\infty} a_n x^n$ について次が成り立つ。

1. **アーベルの補題**：ある点 $x_0 \ne 0$ で $\sum a_n x_0^n$ が収束すれば、$|x| < |x_0|$ で絶対収束する。
2. **収束半径の公式**：
   - **比の公式**：$L = \lim_{n \to \infty}\left|\frac{a_{n+1}}{a_n}\right|$ が存在するとき $R = \frac{1}{L}$（$L = 0 \Rightarrow R = \infty$、$L = \infty \Rightarrow R = 0$）。
   - **コーシー＝アダマールの公式**（主張のみ）：すべてのべき級数で常に $\frac{1}{R} = \limsup_{n \to \infty} \sqrt[n]{|a_n|}$。
3. **内側の閉区間での一様収束**（[▶ 06b前編 4:48 から見る](video:calculus_06b_1@4:48)）：$R > 0$ のとき、任意の $0 < r < R$ に対し閉区間 $[-r, r]$ 上で一様収束する。よって $f(x)$ は $(-R, R)$ 全体で連続である（ただし開区間 $(-R, R)$ 全体では一様収束するとは限らない）。
4. **項別微分・項別積分（収束半径は不変）**（[▶ 06b後編 0:17 から見る](video:calculus_06b_2@0:17)）：$|x| < R$ において何回でも項別微分・項別積分でき、得られた級数
   $$f'(x) = \sum_{n=1}^{\infty} n a_n x^{n-1}, \qquad \int_0^x f(t)\,dt = \sum_{n=0}^{\infty} \frac{a_n}{n+1} x^{n+1}$$
   の収束半径も元の $R$ と同じである。特に $f$ は $(-R, R)$ で $C^\infty$ 級かつ $a_n = \frac{f^{(n)}(0)}{n!}$。
5. **アーベルの定理（端点での連続性・主張のみ）**：$0 < R < \infty$ かつ端点 $x = R$ で $\sum a_n R^n$ が収束すれば $\lim_{x \to R-0} f(x) = \sum_{n=0}^\infty a_n R^n$（左端点 $x = -R$ でも同様）。
:::

## 6. 導出・証明

### 6.1 数値級数の判定法の証明

:::proof 必要条件・絶対収束 $\Rightarrow$ 収束・比判定法・ライプニッツ判定法
- **必要条件**：$S_n \to S$ ならば $S_{n-1} \to S$ でもあるので、$a_n = S_n - S_{n-1} \to S - S = 0$。
- **絶対収束 $\Rightarrow$ 収束**：すべての $n$ で $0 \le a_n + |a_n| \le 2|a_n|$ が成り立つ。$\sum |a_n|$ が収束するので比較判定法より正項級数 $\sum (a_n + |a_n|)$ が収束し、差をとって $\sum a_n = \sum (a_n + |a_n|) - \sum |a_n|$ も収束する（第05回の広義積分の絶対収束とまったく同じ証明構造）。
- **比判定法**：$\lim_{n \to \infty} \frac{a_{n+1}}{a_n} = r$ とする。$r < 1$ のときは $r < \rho < 1$ なる定数 $\rho$ を挟むと、ある番号 $m$ 以降は $a_{n+1} \le \rho a_n$、よって $a_n \le a_m \rho^{n-m}$ となり、公比 $\rho < 1$ の等比級数との比較で収束する（根判定法も同様に $a_n \le \rho^n$ で等比級数と比較する）。$r > 1$ のときは十分大きな $n$ で $a_{n+1} > a_n > 0$ となり $a_n \to 0$ に反するので発散する。
- **ライプニッツ判定法**：$b_1 \ge b_2 \ge \cdots \ge 0,\ b_n \to 0$ とする。偶数部分和は $S_{2m} = S_{2m-2} + (b_{2m-1} - b_{2m}) \ge S_{2m-2}$ より単調増加であり、かつ $S_{2m} = b_1 - (b_2 - b_3) - \cdots - b_{2m} \le b_1 = S_1$ と上に有界なので極限 $S = \lim_{m \to \infty} S_{2m}$ をもつ。奇数部分和は $S_{2m-1} = S_{2m} + b_{2m} \to S + 0 = S$（上から単調減少）なので $S_n \to S$。さらに常に $S_{2m} \le S \le S_{2m-1}$ および $S_{2m} \le S \le S_{2m+1}$ より、真の和 $S$ は隣り合う $S_m$ と $S_{m+1}$ の間にあり $|S - S_m| \le |S_{m+1} - S_m| = b_{m+1}$ を得る。
:::

### 6.2 $\varepsilon/3$ 論法・$M$ 判定法・項別積分・項別微分の証明

:::proof 一様極限の連続性（$\varepsilon/3$ 論法）と $M$ 判定法
**1. 連続性（$\varepsilon/3$ 論法）**：任意の $a \in I$ と $\varepsilon > 0$ をとる。
- 一様収束より、ある番号 $m$ が存在して**すべての $x \in I$** に対し $|f_m(x) - f(x)| < \frac{\varepsilon}{3}$。
- 固定した $f_m$ は点 $a$ で連続なので、ある $\delta > 0$ が存在して $x \in I,\ |x - a| < \delta \implies |f_m(x) - f_m(a)| < \frac{\varepsilon}{3}$。
- 三角不等式より、$|x - a| < \delta$ を満たすすべての $x \in I$ で
  $$|f(x) - f(a)| \le |f(x) - f_m(x)| + |f_m(x) - f_m(a)| + |f_m(a) - f(a)| < \frac{\varepsilon}{3} + \frac{\varepsilon}{3} + \frac{\varepsilon}{3} = \varepsilon.$$
  （第 1 項で $x$ が動くにもかかわらず共通の $m$ で押さえられる点が、一様収束の本質である。）

**2. ワイエルシュトラスの $M$ 判定法**：各 $x \in I$ で比較判定法より $\sum |f_n(x)|$ が収束し和 $S(x)$ が定まる。第 $m$ 部分和 $S_m(x)$ との差は任意の $x \in I$ について
$$|S(x) - S_m(x)| = \left|\sum_{n=m+1}^{\infty} f_n(x)\right| \le \sum_{n=m+1}^{\infty} |f_n(x)| \le \sum_{n=m+1}^{\infty} M_n.$$
右辺は $x$ によらず、収束する級数の尻尾なので $m \to \infty$ で $0$ へ収束する。よって $\sup_{x \in I} |S(x) - S_m(x)| \to 0$。
:::

:::proof 項別積分と項別微分
**1. 項別積分**：$f_n$ は連続かつ $f$ に一様収束するので $f$ も連続（可積分）。定積分の絶対値不等式より
$$\left|\int_a^b f_n(x)\,dx - \int_a^b f(x)\,dx\right| \le \int_a^b |f_n(x) - f(x)|\,dx \le (b - a)\sup_{x \in [a, b]} |f_n(x) - f(x)| \to 0.$$

**2. 項別微分**：$f_n \in C^1([a, b])$ より、微積分の基本定理（後半）から任意の $x \in [a, b]$ で $f_n(x) = f_n(c) + \int_c^x f_n'(t)\,dt$。$f_n' \to g$ は $[a, b]$ 上で一様収束するので $g$ は連続であり、$f_n(c) \to L$ として $f(x) := L + \int_c^x g(t)\,dt$ とおくと、
$$\sup_{x \in [a, b]} |f_n(x) - f(x)| \le |f_n(c) - L| + (b - a)\sup_{t \in [a, b]} |f_n'(t) - g(t)| \to 0.$$
よって $f_n \to f$ は一様収束する。さらに $g$ が連続なので、微積分の基本定理（前半）により $f'(x) = g(x) = \lim_{n \to \infty} f_n'(x)$（よって $f \in C^1([a, b])$）。
:::

### 6.3 べき級数のアーベルの補題・比の公式・一様収束・収束半径不変の証明

:::proof アーベルの補題・比の公式・内側の閉区間での一様収束・項別微積分の方針
1. **アーベルの補題**：$\sum a_n x_0^n$ が収束 $\Rightarrow a_n x_0^n \to 0 \Rightarrow$ 有界ゆえ $\exists M > 0:\ |a_n x_0^n| \le M$（すべての $n$）。$|x| < |x_0|$ とし $r := |x / x_0| < 1$ とおけば $|a_n x^n| = |a_n x_0^n|\cdot r^n \le M r^n$ となり、公比 $r < 1$ の等比級数との比較で絶対収束する。
2. **比の公式**：$\left|\frac{a_{n+1} x^{n+1}}{a_n x^n}\right| = \left|\frac{a_{n+1}}{a_n}\right||x| \to L|x|$ より、$L|x| < 1 \iff |x| < 1/L$ で絶対収束、$|x| > 1/L$ で発散。
3. **内側の閉区間での一様収束**：$0 < r < R$ をとると $x = r$ で絶対収束するので $\sum |a_n| r^n < \infty$。$|x| \le r$ で $|a_n x^n| \le |a_n| r^n =: M_n$ より $M$ 判定法で $[-r, r]$ 上一様収束し、任意の $x_0 \in (-R, R)$ はある $[-r, r]$ に含まれるため $(-R, R)$ 全体で連続となる。
4. **項別微積分で収束半径が変わらない理由**：$\lim_{n \to \infty} \sqrt[n]{n} = \lim_{n \to \infty} e^{\frac{\log n}{n}} = 1$ より、係数に $n$ を掛けても $n+1$ で割ってもコーシー＝アダマールの公式 $\limsup \sqrt[n]{|a_n|} = 1/R$ の値は変わらない。よって導関数級数も任意の内側の閉区間 $[-r, r]$ で一様収束し、項別微分・項別積分の定理がそのまま効く。
:::

### 6.4 つまずきやすい点と反例（過去回の回収を含む）

:::warning 注意 6.1：仮定を 1 つ落とすと何が壊れるか
- **比判定法の $r = 1$ は判定不能**：$\sum \frac{1}{n}$（発散）と $\sum \frac{1}{n^2}$（収束）はどちらも比・根の極限が $1$。$r = 1$ で「発散」と早合点してはならない。
- **ディリクレ関数（第04a回の回収）**：$[0, 1]$ の有理数を $r_1, r_2, \dots$ と並べ、最初の $k$ 個だけ $1$・他を $0$ とする関数 $f_k$ は各 $k$ でリーマン可積分かつ $\int_0^1 f_k = 0$ だが、各点極限のディリクレ関数 $D(x)$ はリーマン積分不能（$\sup|f_k - D| = 1$ で一様収束しない）。こうした極限を扱う拡張が現代の**ルベーグ積分**（名前のみ紹介）。
- **項別微分の 2 つの反例**：
  - $g_n(x) = \frac{\sin(nx)}{\sqrt{n}}$ は $\sup|g_n| = \frac{1}{\sqrt{n}} \to 0$ で一様収束するが、導関数 $g_n'(x) = \sqrt{n}\cos(nx)$ は $x = 0$ で $\sqrt{n} \to \infty$ と発散する（元の列の一様収束では足りない）。
  - $f_n(x) = n$ は $f_n'(x) = 0 \to 0$ 一様だが $f_n(x) \to \infty$ で発散する（1 点での収束が必要）。
- **べき級数は開区間 $(-R, R)$ 全体では一様収束するとは限らない**：$\sum_{n=0}^\infty x^n = \frac{1}{1-x}$ の剰余は $\left|\frac{1}{1-x} - S_m(x)\right| = \frac{|x|^{m+1}}{1-x}$ であり、$x \to 1-0$ で任意の $m$ に対して $\infty$ へ発散する。しかし内側の閉区間 $[-0.9, 0.9]$ に制限すれば優級数 $\sum 0.9^n = 10$ により全域で誤差 $\le 10 \times 0.9^{m+1}$ となる（$m = 50$ で約 $0.0464$、[▶ 06b前編 6:17 から見る](video:calculus_06b_1@6:17)）。
:::

## 7. 図解・グラフ

ここまで現れた一様収束・怪物関数・交換不能の反例・べき級数の収束範囲を 4 枚の図で確認します。

:::figure{src="figures/pointwise_vs_uniform_xn.svg" alt="f_n(x)=x^n の区間 [0,1]（各点収束のみ、sup=1）と区間 [0,1/2]（一様収束、sup=2^-n→0）のグラフ比較"}
図 7.1：$f_n(x) = x^n$ の比較。左の $[0, 1]$ ではどの $n$ でも $x \to 1$ 付近が $\varepsilon$ 帯から飛び出し $\sup = 1$ のまま不連続関数へ収束する。右の $[0, 1/2]$ では $n = 7$ で区間全体が $\varepsilon = 0.01$ 帯へ一斉に収まる。
:::

:::figure{src="figures/weierstrass_function.svg" alt="ワイエルシュトラス関数 W(x)=Σ (1/2)^n cos(13^n π x) の部分和 N=0, 1, 5 のグラフと区間 [0, 0.12] の拡大図"}
図 7.2：第02b回の約束を回収するワイエルシュトラス関数 $W(x) = \sum_{n=0}^\infty (1/2)^n \cos(13^n \pi x)$（$a = 1/2, b = 13$）。右上拡大図のように細部を拡大しても細かいギザギザが現れ続け、$\mathbb{R}$ 全体で連続なのに至る所微分不可能である。
:::

:::figure{src="figures/counterexamples_int_diff.svg" alt="左：f_n(x)=n x e^(-nx^2) のトゲが無限大へ伸びて積分が 1/2 に残る図。右：g_n(x)=sin(nx)/√n は一様に 0 に収束するのに導関数 √n cos(nx) が爆発する図"}
図 7.3：極限交換が破れる 2 つの反例。左は各点 $0$ に収束するのに面積 $\frac{1}{2}$ が保たれる $n x e^{-nx^2}$、右は関数列自身は一様に $0$ に収束するのに導関数列が爆発する $\frac{\sin(nx)}{\sqrt{n}}$。
:::

:::figure{src="figures/log_and_arctan_series.svg" alt="左：log(1+x) の部分和が x=-0.8 でも log(0.2) に収束する図。右：arctan x の部分和が [-1,1] で収束し |x|>1 で発散する図"}
図 7.4：項別積分で導いた 2 つのべき級数展開。左の $\log(1+x)$ では負の点 $x = -0.8$ でも $S_{20} \approx -1.608$ が $\log 0.2 \approx -1.609$ に重なり、右の $\arctan x$ では $x = 1$ の端点にライプニッツ級数 $\pi/4$ が現れる一方 $|x| > 1$ では直ちに発散する。
:::

## 8. 応用例

### 8.1 数値級数と $M$ 判定法・ワイエルシュトラス関数

:::example 正項級数と交代級数の実戦判定
1. **比較判定法（$\sum_{n=1}^\infty \frac{1}{n^2}$）**：$n \ge 2$ で $\frac{1}{n^2} < \frac{1}{n(n-1)} = \frac{1}{n-1} - \frac{1}{n}$ より、望遠鏡和で $S_m < 1 + (1 - \frac{1}{m}) = 2 - \frac{1}{m} < 2$。上に有界ゆえ収束する（厳密な和は $\frac{\pi^2}{6} \approx 1.645$。$m = 4$ で $S_4 = \frac{205}{144} \approx 1.424 < 1.75$）。
2. **比判定法（$\sum_{n=1}^\infty \frac{n}{2^n}$）**（[▶ 06a前編 4:35 から見る](video:calculus_06a_1@4:35)）：$\frac{a_{n+1}}{a_n} = \frac{n+1}{2n} \to \frac{1}{2} < 1$ より収束。最初の 4 項は $\frac{13}{8} = 1.625$（問 5 の項別微分から厳密和 $2$）。
3. **根判定法（$\sum_{n=1}^\infty \left(\frac{n}{2n+1}\right)^n$）**：式全体が $n$ 乗なので $\sqrt[n]{a_n} = \frac{n}{2n+1} \to \frac{1}{2} < 1$ で即収束。
4. **交代調和級数（$\sum_{n=1}^\infty \frac{(-1)^{n+1}}{n}$）**：$1/n \downarrow 0$ よりライプニッツ判定法で収束（和 $\log 2 \approx 0.693$）。部分和は $S_1 = 1,\ S_2 = 0.5,\ S_3 = \frac{5}{6} \approx 0.833,\ S_4 = \frac{7}{12} \approx 0.583$ と $\log 2$ を上下から挟み、$|S - S_4| \le \frac{1}{5}$。絶対値の級数 $\sum \frac{1}{n}$ は発散するため条件収束。
:::

:::example $M$ 判定法：$\sum \frac{\sin(nx)}{n^2}$ とワイエルシュトラス関数（第02b回の回収）
1. **$\sum_{n=1}^\infty \frac{\sin(nx)}{n^2}$**：$\left|\frac{\sin(nx)}{n^2}\right| \le \frac{1}{n^2}$ かつ $\sum \frac{1}{n^2} = \frac{\pi^2}{6} < \infty$ より $\mathbb{R}$ 全体で一様収束し和は連続。$m = 100$ 項で打ち切った誤差は全域で $\sum_{n=101}^\infty \frac{1}{n^2} < \frac{1}{100} = 0.01$ 以下。
2. **ワイエルシュトラスの関数**（[▶ 06a後編 4:06 から見る](video:calculus_06a_2@4:06)）：$W(x) = \sum_{n=0}^\infty a^n \cos(b^n \pi x)$ で $0 < a < 1$、$b$ は正の奇数、$ab > 1 + \frac{3\pi}{2} \approx 5.712$ とする（例：$a = \frac{1}{2},\ b = 13 \implies ab = 6.5$）。$|a^n \cos(b^n \pi x)| \le a^n$ かつ $\sum_{n=0}^\infty a^n = \frac{1}{1-a} = 2 < \infty$ なので $M$ 判定法より $\mathbb{R}$ 全体で一様収束し連続である。一方、項の傾きの大きさは $(ab)^n = 6.5^n$ で爆発し、$W(x)$ はすべての点で微分不可能となる（主張のみ）。
:::

### 8.2 収束半径の 3 パターン・端点・$\log(1+x)$ と $\arctan x$ の展開

:::example 収束半径の 3 パターン（$R = 1, \infty, 0$）と端点の個別判定
- **3 パターン**（[▶ 06b前編 2:38 から見る](video:calculus_06b_1@2:38)）：$\sum x^n$ は比 $1 \implies R = 1$（収束区間 $(-1, 1)$）、$\sum \frac{x^n}{n!} = e^x$ は比 $\frac{1}{n+1} \to 0 \implies R = \infty$、$\sum n! x^n$ は比 $n+1 \to \infty \implies R = 0$（$x = 0.01$ でも $n \ge 100$ から隣の比 $(n+1)\cdot 0.01 > 1$ で爆発）。
- **端点の個別判定（$\sum_{n=1}^\infty \frac{x^n}{n}$）**（[▶ 06b前編 3:43 から見る](video:calculus_06b_1@3:43)）：比 $\frac{n}{n+1} \to 1 \implies R = 1$。端点 $x = 1$ では調和級数 $\sum \frac{1}{n}$ で発散、$x = -1$ では交代調和級数 $\sum \frac{(-1)^n}{n} = -\log 2$ で条件収束。よって収束区間は半開区間 $[-1, 1)$。
:::

:::example $\log(1+x)$ の $-1 < x \le 1$ 展開（第03回の回収）
$|t| < 1$ で等比級数 $\frac{1}{1+t} = \sum_{n=0}^\infty (-1)^n t^n$（$R = 1$）を $0$ から $x$（$|x| < 1$）まで項別積分すると（[▶ 06b後編 1:23 から見る](video:calculus_06b_2@1:23)）、
$$\log(1 + x) = \int_0^x \frac{dt}{1 + t} = \sum_{n=1}^{\infty} \frac{(-1)^{n+1}}{n} x^n \qquad (-1 < x < 1).$$
第03回のラグランジュ剰余で示せなかった $x = -0.8$（目標 $\log(0.2) \approx -1.6094$）でも、部分和は $S_1 = -0.800,\ S_2 = -1.120,\ S_3 \approx -1.291,\ S_5 \approx -1.459,\ S_{10} \approx -1.579,\ S_{20} \approx -1.608$ と確実に収束する。さらに右端点 $x = 1$ で交代調和級数が収束するため、アーベルの定理より $x = 1$ の $\log 2 = 1 - \frac{1}{2} + \frac{1}{3} - \cdots$ も従う。
:::

:::example $\arctan x$ の展開とライプニッツの級数 $\frac{\pi}{4}$
$|t| < 1$ で $\frac{1}{1+t^2} = \sum_{n=0}^\infty (-1)^n t^{2n}$（$R = 1$）を $0$ から $x$ まで項別積分すると（[▶ 06b後編 2:56 から見る](video:calculus_06b_2@2:56)）、
$$\arctan x = \int_0^x \frac{dt}{1 + t^2} = \sum_{n=0}^{\infty} \frac{(-1)^n}{2n + 1} x^{2n+1} \qquad (|x| < 1).$$
端点 $x = \pm 1$ でライプニッツ判定法により収束するため、アーベルの定理から $|x| \le 1$ 全体で等式が成り立ち、$x = 1$ で**ライプニッツの級数** $\frac{\pi}{4} = 1 - \frac{1}{3} + \frac{1}{5} - \frac{1}{7} + \cdots$ を得る。境界上のため収束は遅く、$4S_5 \approx 3.340,\ 4S_{10} \approx 3.042,\ 4S_{100} \approx 3.132$ である（実用では原点に近いマチンの公式 $\frac{\pi}{4} = 4\arctan\frac{1}{5} - \arctan\frac{1}{239}$ などを使う）。
:::

| 対象 | 判定法・収束半径 $R$ | 収束区間・厳密値 | 数値確認（部分和・近似） |
| --- | --- | --- | --- |
| $\sum_{n=1}^\infty \frac{1}{n^2}$ | 比較判定法（$r=1$ で比は不能） | $\frac{\pi^2}{6} \approx 1.645$ | $S_4 = \frac{205}{144} \approx 1.424 < 1.75$ |
| $\sum_{n=1}^\infty \frac{n}{2^n}$ | 比判定法（$r = 1/2$） | $2$（項別微分で導出） | $S_4 = \frac{13}{8} = 1.625$ |
| $\sum_{n=1}^\infty \frac{(-1)^{n+1}}{n}$ | ライプニッツ判定法（条件収束） | $\log 2 \approx 0.693$ | $S_1=1,\ S_2=0.5,\ S_3 \approx 0.833,\ S_4 \approx 0.583$ |
| $\sum_{n=1}^\infty \frac{(-1)^{n+1}}{n} x^n$ | $R = 1$・項別積分 | $(-1, 1]$ で $\log(1+x)$ | $x=-0.8$: $S_{20} \approx -1.608 \to \log 0.2 \approx -1.609$ |
| $\sum_{n=0}^\infty \frac{(-1)^n}{2n+1} x^{2n+1}$ | $R = 1$・項別積分 | $[-1, 1]$ で $\arctan x$ | $x=1$: $4S_5 \approx 3.340,\ 4S_{10} \approx 3.042,\ 4S_{100} \approx 3.132$ |
| $\sum_{n=1}^\infty \frac{x^n}{n \cdot 2^n}$ | 比の公式（$R = 2$） | $[-2, 2)$（$x=2$ 発散） | $x = -2$ で $-\log 2 \approx -0.693$ |
| $\sum_{n=1}^\infty \frac{n}{3^n}$ | 項別微分（$x = 1/3$） | $\frac{3}{4} = 0.75$ | $S_4 = \frac{58}{81} \approx 0.716$ |
| $\sum_{n=1}^\infty \frac{n!}{n^n} x^n$ | 比の公式（$R = e$） | $R = e \approx 2.718$ | $(1 + 1/n)^{-n} \to 1/e$ |

:::code{lang="python" title="Python（sympy）で反例の積分・部分和・級数の和を確かめる"}
```python
import sympy as sp

x, n = sp.symbols("x n", real=True, positive=True)
k = sp.Symbol("k", integer=True, positive=True)

# 1. 項別積分の反例 f_n(x) = n x exp(-n x^2)
In = sp.integrate(n * x * sp.exp(-n * x**2), (x, 0, 1))
print("int_0^1 n x e^(-n x^2) dx =", sp.simplify(In), "-> limit =", sp.limit(In, n, sp.oo))

# 2. log(1 + x) の x = -0.8 での部分和
xv = sp.Rational(-4, 5)
for N in [1, 2, 5, 10, 20]:
    s = sum(((-1) ** (j + 1)) * (xv ** j) / j for j in range(1, N + 1))
    print(f"log(0.2) S_{N:2d} = {float(s):.6f}  (true = {float(sp.log(sp.Rational(1, 5))):.6f})")

# 3. 主要な無限級数の厳密和
for name, expr in [
    ("sum 1/k^2",        sp.summation(1 / k**2, (k, 1, sp.oo))),
    ("sum k/2^k",        sp.summation(k / 2**k, (k, 1, sp.oo))),
    ("sum k/3^k",        sp.summation(k / 3**k, (k, 1, sp.oo))),
    ("sum 3^k/k!",       sp.summation(3**k / sp.factorial(k), (k, 1, sp.oo))),
    ("sum (-1)^(k+1)/k", sp.summation((-1) ** (k + 1) / k, (k, 1, sp.oo))),
]:
    print(f"{name:18s} = {sp.simplify(expr)}  (~ {float(expr.evalf()):.6f})")
```
:::

## 9. 演習問題と解答

問 1〜3 は第06a回の確認問題（[▶ 06a後編 8:30 から見る](video:calculus_06a_2@8:30)）、問 4〜6 は第06b回の確認問題（[▶ 06b後編 4:24 から見る](video:calculus_06b_2@4:24)・[▶ 5:55 から見る](video:calculus_06b_2@5:55)）、問 7〜8 は本テキストの追加演習です。まず自力で解いてから解答を開いてください。

:::exercise{id="q1"} 問1（関数列の ℝ 全体での一様収束：第06a回 確認問題1）
関数列 $f_n(x) = \dfrac{x}{1 + n x^2}$（$n = 1, 2, \dots$）は $\mathbb{R}$ 全体で $0$ に一様収束することを示せ。

:::solution
任意の固定された $x \in \mathbb{R}$ に対し $\lim_{n \to \infty} f_n(x) = 0$（各点極限は $0$）。また $f_n(-x) = -f_n(x)$（奇関数）なので、$|f_n(x)|$ の上限は $x \ge 0$ で調べればよい。

$x \ge 0$ で微分すると
$$f_n'(x) = \frac{(1 + n x^2) - x(2nx)}{(1 + n x^2)^2} = \frac{1 - n x^2}{(1 + n x^2)^2}.$$
$0 \le x < \frac{1}{\sqrt{n}}$ で $f_n'(x) > 0$、$x > \frac{1}{\sqrt{n}}$ で $f_n'(x) < 0$ となるため、最大値は $x = \frac{1}{\sqrt{n}}$ で達成される：
$$\sup_{x \in \mathbb{R}} |f_n(x) - 0| = f_n\left(\frac{1}{\sqrt{n}}\right) = \frac{1/\sqrt{n}}{1 + 1} = \frac{1}{2\sqrt{n}}.$$
$n \to \infty$ で $\frac{1}{2\sqrt{n}} \to 0$ なので、$f_n$ は $\mathbb{R}$ 全体で $0$ に一様収束する。

**別解（相加相乗平均）**：すべての $x \in \mathbb{R}$ で $1 + n x^2 \ge 2\sqrt{n}\,|x|$ が成り立つから、$|f_n(x)| = \frac{|x|}{1 + n x^2} \le \frac{1}{2\sqrt{n}} \to 0$（等号は $x = \pm \frac{1}{\sqrt{n}}$ で成立）。
:::
:::

:::exercise{id="q2"} 問2（比判定法と級数の和：第06a回 確認問題2）
数値級数 $\displaystyle \sum_{n=1}^{\infty} \frac{3^n}{n!}$ の収束を比判定法で示し、さらに $e^x$ のマクローリン展開から厳密な和と近似値（小数第 3 位）を求めよ。

:::solution
$a_n = \frac{3^n}{n!} > 0$ とおくと、隣り合う項の比は
$$\frac{a_{n+1}}{a_n} = \frac{3^{n+1}}{(n+1)!} \cdot \frac{n!}{3^n} = \frac{3}{n + 1} \to 0 < 1 \qquad (n \to \infty).$$
よって比判定法によりこの級数は収束する。さらに $e^x = \sum_{n=0}^{\infty} \frac{x^n}{n!}$（$R = \infty$）に $x = 3$ を代入し、$n = 0$ の項 $1$ を除くと、
$$\sum_{n=1}^{\infty} \frac{3^n}{n!} = e^3 - 1 \approx 19.086.$$
:::
:::

:::exercise{id="q3"} 問3（ワイエルシュトラスの M 判定法と和の連続性：第06a回 確認問題3）
関数項級数 $\displaystyle \sum_{n=1}^{\infty} \frac{\cos(nx)}{2^n}$ が $\mathbb{R}$ 全体で一様収束し、その和関数が $\mathbb{R}$ 全体で連続であることを示せ。

:::solution
$f_n(x) = \frac{\cos(nx)}{2^n}$ とおく。すべての $x \in \mathbb{R}$ に対して $|\cos(nx)| \le 1$ より
$$|f_n(x)| = \frac{|\cos(nx)|}{2^n} \le \frac{1}{2^n} =: M_n.$$
正項数値級数 $\sum_{n=1}^{\infty} M_n = \sum_{n=1}^{\infty} \frac{1}{2^n} = \frac{1/2}{1 - 1/2} = 1 < \infty$ は公比 $\frac{1}{2}$ の等比級数で収束する。したがってワイエルシュトラスの $M$ 判定法より、$\sum_{n=1}^\infty \frac{\cos(nx)}{2^n}$ は $\mathbb{R}$ 全体で一様収束する。

さらに各項 $f_n(x) = \frac{\cos(nx)}{2^n}$ は $\mathbb{R}$ 上で連続であり、部分和 $S_m(x)$ も連続だから、一様極限（和関数）も $\mathbb{R}$ 全体で連続である。
:::
:::

:::exercise{id="q4"} 問4（べき級数の収束半径と端点の個別判定：第06b回 確認問題1）
べき級数 $\displaystyle \sum_{n=1}^{\infty} \frac{x^n}{n \cdot 2^n}$ の収束半径 $R$ と収束区間（端点の収束・発散を含む）を求めよ。

:::solution
係数 $a_n = \frac{1}{n \cdot 2^n}$ に対し比の公式を用いると、
$$\left|\frac{a_{n+1}}{a_n}\right| = \frac{n \cdot 2^n}{(n + 1) \cdot 2^{n+1}} = \frac{1}{2} \cdot \frac{n}{n + 1} \to \frac{1}{2} \qquad (n \to \infty).$$
よって収束半径は $R = \frac{1}{1/2} = 2$（$|x| < 2$ で絶対収束、$|x| > 2$ で発散）。

次に両端点 $x = \pm 2$ を個別に判定する：
- $x = 2$：$\sum_{n=1}^\infty \frac{2^n}{n \cdot 2^n} = \sum_{n=1}^\infty \frac{1}{n}$（調和級数 $\implies$ **発散**）。
- $x = -2$：$\sum_{n=1}^\infty \frac{(-2)^n}{n \cdot 2^n} = \sum_{n=1}^\infty \frac{(-1)^n}{n}$（交代調和級数 $\implies$ ライプニッツ判定法で**条件収束**、和は $-\log 2 \approx -0.693$）。

以上より、**収束半径 $R = 2$、収束区間は $[-2, 2)$** である（検算：$t = x/2$ とおくと $\sum t^n / n$ の収束区間 $[-1, 1)$ を $2$ 倍した $[-2, 2)$ に一致する）。
:::
:::

:::exercise{id="q5"} 問5（べき級数の項別微分による数値級数の和：第06b回 確認問題2）
等比級数 $\dfrac{1}{1 - x} = \displaystyle \sum_{n=0}^{\infty} x^n$（$|x| < 1$）を項別微分して $\displaystyle \sum_{n=1}^{\infty} n x^{n-1} = \frac{1}{(1 - x)^2}$ を導き、これを用いて数値級数 $\displaystyle \sum_{n=1}^{\infty} \frac{n}{3^n}$ の和を求めよ。

:::solution
$\sum_{n=0}^\infty x^n$ の収束半径は $R = 1$ なので、$|x| < 1$ で項別微分できて
$$\frac{1}{(1 - x)^2} = \frac{d}{dx}\left(\frac{1}{1 - x}\right) = \sum_{n=1}^{\infty} n x^{n-1} \qquad (|x| < 1).$$
両辺に $x$ を掛けると $\frac{x}{(1 - x)^2} = \sum_{n=1}^{\infty} n x^n$（$|x| < 1$）。$x = \frac{1}{3}$ は $|x| < 1$ の内側なのでそのまま代入でき、
$$\sum_{n=1}^{\infty} \frac{n}{3^n} = \frac{1/3}{(1 - 1/3)^2} = \frac{1/3}{4/9} = \frac{3}{4} = 0.75.$$
検算として最初の 4 項の和は $\frac{1}{3} + \frac{2}{9} + \frac{3}{27} + \frac{4}{81} = \frac{58}{81} \approx 0.716$ であり、確かに $0.75$ に近づいている（同様に $x = \frac{1}{2}$ を入れれば $\sum_{n=1}^\infty \frac{n}{2^n} = 2$ も得られる）。
:::
:::

:::exercise{id="q6"} 問6（ネイピア数 e が現れる収束半径：第06b回 確認問題3）
べき級数 $\displaystyle \sum_{n=1}^{\infty} \frac{n!}{n^n} x^n$ の収束半径 $R$ を求めよ。

:::solution
$a_n = \frac{n!}{n^n} > 0$ として比の公式を使う：
$$\frac{a_{n+1}}{a_n} = \frac{(n+1)!}{(n+1)^{n+1}} \cdot \frac{n^n}{n!} = \frac{n + 1}{(n+1)^{n+1}} \cdot n^n = \left(\frac{n}{n + 1}\right)^n = \frac{1}{\left(1 + \frac{1}{n}\right)^n}.$$
ネイピア数 $e$ の定義 $\lim_{n \to \infty} \left(1 + \frac{1}{n}\right)^n = e$ より $\lim_{n \to \infty} \frac{a_{n+1}}{a_n} = \frac{1}{e}$。したがって収束半径は
$$R = \frac{1}{1/e} = e \approx 2.718.$$
:::
:::

:::exercise{id="q7"} 問7（閉区間全体での一様収束と項別積分の厳密値）
べき級数 $f(x) = \displaystyle \sum_{n=1}^{\infty} \frac{x^n}{n^2}$ について次を求めよ。

1. 収束区間を求め、その閉区間**全体**で一様収束することを $M$ 判定法で示せ。
2. 項別積分を用いて $\displaystyle \int_0^1 f(x)\,dx = \sum_{n=1}^{\infty} \frac{1}{n^2(n+1)}$ の厳密値と近似値（小数第 3 位）を求めよ（$\sum_{n=1}^\infty \frac{1}{n^2} = \frac{\pi^2}{6}$ を用いてよい）。

:::solution
1. $a_n = \frac{1}{n^2}$ より $\left|\frac{a_{n+1}}{a_n}\right| = \left(\frac{n}{n+1}\right)^2 \to 1$ なので収束半径は $R = 1$。両端点 $x = \pm 1$ では $\sum \frac{|(\pm 1)^n|}{n^2} = \sum \frac{1}{n^2} < \infty$ なので両端とも絶対収束し、収束区間は閉区間 $[-1, 1]$ である。
   すべての $x \in [-1, 1]$ で $\left|\frac{x^n}{n^2}\right| \le \frac{1}{n^2}$ かつ $\sum_{n=1}^\infty \frac{1}{n^2} < \infty$ だから、$M$ 判定法により $f(x)$ は閉区間 $[-1, 1]$ 全体で一様収束する。
2. $[0, 1] \subset [-1, 1]$ 上で一様収束するので項別積分でき、
   $$\int_0^1 f(x)\,dx = \sum_{n=1}^{\infty} \int_0^1 \frac{x^n}{n^2}\,dx = \sum_{n=1}^{\infty} \frac{1}{n^2(n+1)}.$$
   部分分数分解 $\frac{1}{n^2(n+1)} = \frac{1}{n^2} - \left(\frac{1}{n} - \frac{1}{n+1}\right)$ と望遠鏡和 $\sum_{n=1}^\infty\left(\frac{1}{n} - \frac{1}{n+1}\right) = 1$ より、
   $$\int_0^1 f(x)\,dx = \frac{\pi^2}{6} - 1 \approx 0.645.$$
:::
:::

:::exercise{id="q8"} 問8（非初等積分のべき級数展開とライプニッツ誤差評価）
$e^{-t^2} = \displaystyle \sum_{n=0}^{\infty} \frac{(-1)^n t^{2n}}{n!}$（$R = \infty$）を項別積分して次を求めよ。

1. すべての実数 $x$ で $\displaystyle \int_0^x e^{-t^2}\,dt = \sum_{n=0}^{\infty} \frac{(-1)^n x^{2n+1}}{n!(2n+1)}$ が成り立つことを示せ。
2. $x = 1$ に対して交代級数の誤差評価 $|S - S_m| \le b_{m+1}$ を用い、$\int_0^1 e^{-t^2}\,dt$ を誤差 $0.001$ 未満で近似するのに十分な最小の $m$（$n = 0$ から $m$ までの和 $S_m$）と、その近似値 $S_m$ を求めよ。

:::solution
1. べき級数 $\sum_{n=0}^{\infty} \frac{(-1)^n t^{2n}}{n!}$ の収束半径は $R = \infty$ なので、任意の実数 $x$ に対して $0$ と $x$ を結ぶ閉区間上で一様収束する。項別積分より
   $$\int_0^x e^{-t^2}\,dt = \sum_{n=0}^{\infty} \frac{(-1)^n}{n!} \int_0^x t^{2n}\,dt = \sum_{n=0}^{\infty} \frac{(-1)^n x^{2n+1}}{n!(2n+1)} \qquad (x \in \mathbb{R}).$$
2. $x = 1$ のとき $\int_0^1 e^{-t^2}\,dt = \sum_{n=0}^{\infty} (-1)^n b_n$、$b_n = \frac{1}{n!(2n+1)}$ は正で単調減少し $0$ に収束する。値を調べると
   $$b_0 = 1,\quad b_1 = \frac{1}{3},\quad b_2 = \frac{1}{10} = 0.1,\quad b_3 = \frac{1}{42} \approx 0.0238,\quad b_4 = \frac{1}{216} \approx 0.00463,\quad b_5 = \frac{1}{1320} \approx 0.000758 < 0.001.$$
   よって **$m = 4$**（5 項の和 $S_4$）をとれば $|S - S_4| \le b_5 = \frac{1}{1320} < 0.001$ が保証される。このとき
   $$S_4 = 1 - \frac{1}{3} + \frac{1}{10} - \frac{1}{42} + \frac{1}{216} = \frac{5651}{7560} \approx 0.7475.$$
   （真値は $\frac{\sqrt{\pi}}{2}\operatorname{erf}(1) \approx 0.74682$、実誤差は約 $0.00066 < 0.000758 < 0.001$ である。）
:::
:::

## 10. 関連する知識ノード

- **このテキストが扱う中心ノード**：[級数の収束判定](node:series_convergence)・[一様収束と極限の交換](node:uniform_convergence)・[べき級数](node:power_series)
- **前提となるノード・テキスト**：[実数の完備性](node:real_number_completeness)・[ボルツァーノ＝ワイエルシュトラスとコーシー列](node:bolzano_weierstrass_cauchy)・[ε-δ 論法](node:epsilon_delta)・[連続関数の基本定理](node:continuous_function)・[連続関数と微分の基本定理](text:calc_02_continuity_mvt)・[テイラー展開とマクローリン展開](text:calc_03_taylor)・[リーマン積分と微積分の基本定理](text:calc_04_riemann_integral)・[広義積分](node:improper_integral)
- **次に進むノード**：[偏微分と全微分](node:total_differential)（第07回・多変数の世界へ）・[フーリエ級数](node:fourier_series)・[フーリエ級数の収束とギブス現象](node:fourier_convergence_gibbs)・[複素べき級数・テイラー展開と一致の定理](node:complex_taylor_identity)・[リーマンゼータ関数とリーマン予想](node:riemann_zeta)・[常微分方程式の入口](node:ode_intro)

:::note 第06回のまとめ
この回で 1 変数微積分の理論がひととおり完結します（[▶ 06b後編 7:11 から見る](video:calculus_06b_2@7:11)）。

1. **数値級数の 5 つの道具**：まず $a_n \to 0$ を確認し、正項級数は「比較・比・根」、交代級数は「ライプニッツ（誤差 $\le b_{m+1}$）」、一般の符号は「絶対収束 $\Rightarrow$ 収束」と「条件収束」で整理する。
2. **一様収束（$\sup |f_n - f| \to 0$）**：関数項級数では定数優級数 $\sum M_n < \infty$ を使うワイエルシュトラスの $M$ 判定法が実戦の主軸になる。
3. **極限交換の 3 定理と反例**：一様収束で「連続性（$\varepsilon/3$ 論法）」「項別積分」、さらに「$f_n \in C^1$・$f_n'$ 一様収束・1 点収束」で「項別微分」が成り立つ。反例：$x^n$・$n x e^{-nx^2}$・ディリクレ関数・$\frac{\sin(nx)}{\sqrt{n}}$。
4. **べき級数と過去の約束の全回収**：アーベルの補題から収束半径 $R$ が定まり、任意の内側の閉区間 $[-r, r]$（$r < R$）で一様収束し項別微積分が自由に行える。ワイエルシュトラス関数（第02回）・$\log(1+x)$ の負側（第03回）・ディリクレ関数（第04回）・条件収束（第05回）のすべてが一様収束と級数論で結ばれた。
:::
