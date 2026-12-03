高校数学では、定積分 $\int_a^b f(x)\,dx$ を「原始関数 $F(x)$ を見つけて $F(b) - F(a)$ と計算するもの」として導入します。しかしこのやり方には大きな弱点があります。たとえば $f(x) = e^{-x^2}$ や $\frac{\sin x}{x}$ のように原始関数が初等関数で表せない関数はどう扱うのか、不連続点を含む関数に面積を定義できるのか、そもそも「微分の逆操作」と「グラフの下の面積」がなぜ一致するのか——これらに答えるには、積分を微分とは独立に定義し直す必要があります。

このテキストでは、有界閉区間上の関数を長方形で上下から挟み込む**ダルブー和（Darboux sum）**によって**リーマン積分（Riemann integral）**を厳密に定義し、連続関数や単調関数がなぜ可積分なのかを証明します。そのうえで、微分と積分を結びつける**微積分の基本定理**を証明し、後半では有理関数の部分分数分解・ワイエルシュトラス置換・無理関数の置換という系統的な積分計算技法までを一貫して整理します。

## 1. 学習目的

このテキストを読み終えると、次のことができるようになります。

- 有界閉区間 $[a, b]$ 上の有界関数 $f$ に対し、分割 $P$・上限和 $U(f, P)$・下限和 $L(f, P)$・上積分・下積分を用いて**リーマン可積分**を定義し、具体例（$x^2$）と反例（ディリクレ関数）を説明できる。
- **可積分条件**（$\forall \varepsilon > 0,\ \exists P:\ U(f, P) - L(f, P) < \varepsilon$）を証明し、これを使って**連続関数の可積分性**（ハイネ＝カントールの定理による）と**単調関数の可積分性**（望遠鏡和による）を示せる。
- **積分の平均値定理**（および重み付き版での非負条件 $g \ge 0$ の必要性）と**微積分の基本定理**（前半：積分の上端微分、後半：原始関数による定積分計算）を、仮定を落とさずに証明・適用できる。
- **有理関数の積分**を「割り算 → 実数範囲の因数分解 → 部分分数分解 → $\log$ と $\arctan$ の基本パーツ」の 4 手順で完遂できる。
- **ワイエルシュトラス置換** $t = \tan(x/2)$ と**無理関数の代表的な 3 種類の置換**（$t = \sqrt{x}$、$x = \sin\theta$、オイラー置換 $t = x + \sqrt{x^2 + 1}$）を使い分け、結果の符号や数値の妥当性を検算できる。

:::note 講義動画との対応
このテキストは全 5 本の講義動画（第04a回 前編・中編・後編、第04b回 前編・後編）の内容を再構成しています。必要に応じて動画の該当箇所を開いてください。

- 第04a回 前編（分割・ダルブー和・上積分と下積分・ディリクレ関数）：[▶ 04a前編 1:18 から見る](video:calculus_04a_1@1:18)
- 第04a回 中編（可積分条件・連続関数と単調関数の可積分性・基本性質）：[▶ 04a中編 0:21 から見る](video:calculus_04a_2@0:21)
- 第04a回 後編（積分の平均値定理・微積分の基本定理・確認問題）：[▶ 04a後編 0:16 から見る](video:calculus_04a_3@0:16)
- 第04b回 前編（有理関数の積分の一般論・部分分数分解・$\int_0^1 \frac{dx}{x^3+1}$）：[▶ 04b前編 1:04 から見る](video:calculus_04b_1@1:04)
- 第04b回 後編（ワイエルシュトラス置換・無理関数の置換・確認問題）：[▶ 04b後編 0:22 から見る](video:calculus_04b_2@0:22)
:::

## 2. 前提知識

この単元の証明では、第01回〜第02回で確立した実数と連続・微分の定理をフル活用します。

- **上限・下限の公理（実数の完備性）**（[実数の完備性](node:real_number_completeness)）：上に有界な非空集合には最小の上界 $\sup$ が、下に有界な非空集合には最大の下界 $\inf$ が存在する。ダルブー和や上積分・下積分の定義そのものに使う。
- **$\varepsilon$-$\delta$ 論法と連続性**（[ε-δ 論法](node:epsilon_delta)・[連続関数の性質](node:continuous_function)）：微積分の基本定理の前半の証明で直接使う。
- **中間値の定理・最大値最小値の定理・ハイネ＝カントールの定理**（[連続関数と微分の基本定理](text:calc_02_continuity_mvt)）：有界閉区間上の連続関数は最大値・最小値をもち、かつ**一様連続**である。連続関数の可積分性と積分の平均値定理の要。
- **ラグランジュの平均値の定理**（[平均値の定理](node:mean_value_theorem)）：微積分の基本定理の後半で $F(x_i) - F(x_{i-1}) = F'(c_i)\Delta x_i$ と書き換える決定打になる。
- **高校微積分の基礎計算**（[高校微分積分の復習](node:hs_calculus)）：置換積分・部分積分・三角関数の倍角公式・$\arctan x$ の微分 $(\arctan x)' = \frac{1}{1+x^2}$。

## 3. 具体例：面積を長方形で上下から挟み込む

厳密な定義に入る前に、「グラフの下の面積を長方形で上下から挟み、幅を細かくして極限をとる」操作が成功する例と失敗する例を並べて見ておきましょう。

:::example 例 3.1：成功例——$f(x) = x^2$ on $[0, 1]$ の長方形近似
区間 $[0, 1]$ を $m$ 等分する分点 $x_i = \frac{i}{m}$（$i = 0, 1, \dots, m$、各小区間の幅 $\Delta x_i = \frac{1}{m}$）を考える（[▶ 04a前編 5:56 から見る](video:calculus_04a_1@5:56)）。
$f(x) = x^2$ は $[0, 1]$ で単調増加なので、各小区間 $\left[\frac{i-1}{m}, \frac{i}{m}\right]$ の最小値は左端 $m_i = \left(\frac{i-1}{m}\right)^2$、最大値は右端 $M_i = \left(\frac{i}{m}\right)^2$ である。

- **$m = 2$（2 等分：$[0, 1/2], [1/2, 1]$）**：内側の長方形の和（下限和）は $L_2 = 0^2\cdot\frac{1}{2} + \left(\frac{1}{2}\right)^2\cdot\frac{1}{2} = \frac{1}{8} = 0.125$、外側の長方形の和（上限和）は $U_2 = \left(\frac{1}{2}\right)^2\cdot\frac{1}{2} + 1^2\cdot\frac{1}{2} = \frac{5}{8} = 0.625$。
- **一般の $m$ 等分**：2 乗和の公式 $\sum_{i=1}^m i^2 = \frac{m(m+1)(2m+1)}{6}$ より、
  $$U(f, P_m) = \sum_{i=1}^{m} \frac{i^2}{m^2} \cdot \frac{1}{m} = \frac{(m+1)(2m+1)}{6m^2} = \frac{1}{3} + \frac{1}{2m} + \frac{1}{6m^2},$$
  $$L(f, P_m) = \sum_{i=1}^{m} \frac{(i-1)^2}{m^2} \cdot \frac{1}{m} = \frac{(m-1)(2m-1)}{6m^2} = \frac{1}{3} - \frac{1}{2m} + \frac{1}{6m^2}.$$
  $m = 4$ では $U_4 = \frac{15}{32} = 0.46875,\ L_4 = \frac{7}{32} = 0.21875$、差は $U_4 - L_4 = \frac{1}{4} = 0.25$。
  一般に差は $U(f, P_m) - L(f, P_m) = \frac{1}{m} \to 0$（$m \to \infty$）となり、上下の長方形の和がともに $\frac{1}{3}$ へ収束する。原始関数を一切使わずに $\int_0^1 x^2\,dx = \frac{1}{3}$ が定まるのである。
:::

:::example 例 3.2：失敗例——ディリクレ関数 $D(x)$ は長方形で挟み切れない
区間 $[0, 1]$ 上で有理数なら $1$、無理数なら $0$ を返す**ディリクレ関数（Dirichlet function）**
$$D(x) = \begin{cases} 1 & (x \in \mathbb{Q} \cap [0, 1]) \\ 0 & (x \in [0, 1] \setminus \mathbb{Q}) \end{cases}$$
を考える（[▶ 04a前編 7:49 から見る](video:calculus_04a_1@7:49)）。
有理数も無理数も実数の中に稠密（どんなに狭い開区間にも両方が含まれる）なので、**どんな分割 $P$ をとっても**すべての小区間 $I_i$ で上限 $M_i = 1$、下限 $m_i = 0$ となる。したがって任意の分割 $P$ で
$$U(D, P) = \sum_{i=1}^{m} 1 \cdot \Delta x_i = 1, \qquad L(D, P) = \sum_{i=1}^{m} 0 \cdot \Delta x_i = 0.$$
分割をどれほど細かくしても上限和 $1$ と下限和 $0$ の隙間は一切縮まらない。すなわち $D(x)$ は**リーマン可積分ではない**。
:::

:::note 発展（測度論・ルベーグ積分への展望）
ディリクレ関数がリーマン積分できないのは、定義域（$x$ 軸）を区間で刻むと有理数と無理数を分離できないためです。値域（$y$ 軸）の側を刻み、有理数集合 $\mathbb{Q} \cap [0, 1]$ の「測度（長さ）が $0$ である」ことを用いる**測度論・ルベーグ積分**（このシリーズの範囲外）では、$D(x)$ は可積分となり積分値は $0$ になります。なお、第06回では「リーマン積分可能な関数の各点極限として $D(x)$ が現れる」という視点からディリクレ関数を再訪します。
:::

## 4. 定義・基本概念

例 3.1・3.2 で直感をつかんだ「長方形で上下から挟む操作」を、上限・下限の公理を用いて厳密に定式化します。

:::definition 分割とダルブー和（上限和・下限和）
有界閉区間 $[a, b]$（$a < b$）と、その上で**有界**な関数 $f\colon [a, b] \to \mathbb{R}$ を考える（[▶ 04a前編 1:18 から見る](video:calculus_04a_1@1:18)）。

1. $[a, b]$ の**分割（partition）** $P$ とは、有限個の点列
   $$P\colon\ a = x_0 < x_1 < x_2 < \dots < x_m = b$$
   のことであり、各小区間 $I_i = [x_{i-1}, x_i]$ の幅を $\Delta x_i = x_i - x_{i-1}$（$i = 1, \dots, m$）とおく。
2. 各小区間 $I_i$ における $f$ の上限と下限を
   $$M_i = \sup_{x \in I_i} f(x), \qquad m_i = \inf_{x \in I_i} f(x)$$
   と定める（$f$ が有界なので $m_i, M_i$ はすべて実数として有限確定する）。
3. 分割 $P$ に対する**上限和（上ダルブー和）**と**下限和（下ダルブー和）**を次で定義する：
   $$U(f, P) = \sum_{i=1}^{m} M_i \Delta x_i, \qquad L(f, P) = \sum_{i=1}^{m} m_i \Delta x_i.$$
:::

$f$ の区間 $[a, b]$ 全体での下限を $m = \inf_{[a,b]} f$、上限を $M = \sup_{[a,b]} f$ とすると、任意の分割 $P$ について直ちに
$$m(b - a) \le L(f, P) \le U(f, P) \le M(b - a)$$
が成り立ちます。

:::theorem 補題（細分の単調性と共通細分）
分割 $P, Q$ が $P \subset Q$（$Q$ が $P$ の分点をすべて含む、すなわち $Q$ が $P$ の**細分**）を満たすとき、次が成り立つ（[▶ 04a前編 2:48 から見る](video:calculus_04a_1@2:48)）：
$$L(f, P) \le L(f, Q) \le U(f, Q) \le U(f, P).$$
したがって、任意の 2 つの分割 $P_1, P_2$ に対して共通細分 $Q = P_1 \cup P_2$ をとることで、
$$L(f, P_1) \le U(f, P_2)$$
が常に成り立つ。
:::

この補題により、すべての分割 $P$ を動かしたとき集合 $\{L(f, P)\}$ は上に有界、集合 $\{U(f, P)\}$ は下に有界となります。実数の完備性（上限・下限の公理）により、次の 2 つの実数が必ず存在します。

:::definition 下積分・上積分・リーマン可積分
$[a, b]$ 上の有界関数 $f$ に対し、
$$\underline{I}(f) = \sup_{P} L(f, P) \quad\text{（下積分）}, \qquad \overline{I}(f) = \inf_{P} U(f, P) \quad\text{（上積分）}$$
と定義する。細分の補題より常に $\underline{I}(f) \le \overline{I}(f)$ が成り立つ（[▶ 04a前編 4:21 から見る](video:calculus_04a_1@4:21)）。

ここで **$\underline{I}(f) = \overline{I}(f)$** が成り立つとき、$f$ は $[a, b]$ 上で**リーマン可積分（Riemann integrable）**であるといい、この共通の値を**定積分**と定めて
$$\int_a^b f(x)\,dx = \underline{I}(f) = \overline{I}(f)$$
と書く。また便宜上、$\int_a^a f(x)\,dx = 0$、および $a < b$ に対し $\int_b^a f(x)\,dx = -\int_a^b f(x)\,dx$ と定める。
:::

## 5. 定理・公式

### 5.1 可積分条件・可積分な関数のクラス・基本性質

:::theorem ダルブーの可積分条件
$[a, b]$ 上の有界関数 $f$ がリーマン可積分であるための必要十分条件は、次が成り立つことである（[▶ 04a中編 0:21 から見る](video:calculus_04a_2@0:21)）：
$$\forall \varepsilon > 0,\ \exists \text{分割 } P \text{ such that } U(f, P) - L(f, P) < \varepsilon.$$
:::

:::theorem 連続関数と単調関数の可積分性
1. **連続関数**（[▶ 04a中編 1:55 から見る](video:calculus_04a_2@1:55)）：$f$ が有界閉区間 $[a, b]$ 上で連続ならば、$f$ は $[a, b]$ 上でリーマン可積分である。
2. **単調関数**（[▶ 04a中編 5:01 から見る](video:calculus_04a_2@5:01)）：$f$ が有界閉区間 $[a, b]$ 上で単調（単調増加または単調減少）ならば、不連続点を含んでいても $f$ は $[a, b]$ 上でリーマン可積分である。
:::

:::theorem 定積分の 4 つの基本性質
$f, g$ が $[a, b]$ 上でリーマン可積分、$\alpha, \beta \in \mathbb{R}$ とするとき、次が成り立つ（[▶ 04a中編 6:31 から見る](video:calculus_04a_2@6:31)）。

1. **線形性**：$\alpha f + \beta g$ は可積分であり、$\int_a^b (\alpha f(x) + \beta g(x))\,dx = \alpha \int_a^b f(x)\,dx + \beta \int_a^b g(x)\,dx$。
2. **区間の加法性**：任意の $c \in (a, b)$ に対し、$f$ が $[a, b]$ で可積分であることと $[a, c], [c, b]$ の両方で可積分であることは同値であり、$\int_a^b f(x)\,dx = \int_a^c f(x)\,dx + \int_c^b f(x)\,dx$。
3. **単調性**：すべての $x \in [a, b]$ で $f(x) \le g(x)$ ならば、$\int_a^b f(x)\,dx \le \int_a^b g(x)\,dx$。
4. **絶対値（三角不等式）**：$|f|$ も可積分であり、$\left|\int_a^b f(x)\,dx\right| \le \int_a^b |f(x)|\,dx$。
:::

### 5.2 積分の平均値定理・微積分の基本定理・ワイエルシュトラス置換

:::theorem 積分の平均値定理（および重み付き版）
1. **積分の平均値定理**（[▶ 04a後編 0:16 から見る](video:calculus_04a_3@0:16)）：$f$ が $[a, b]$（$a < b$）上で**連続**ならば、ある $c \in [a, b]$ が存在して
   $$\int_a^b f(x)\,dx = f(c)(b - a).$$
2. **重み付き版**：$f$ が $[a, b]$ 上で連続、$g$ が $[a, b]$ 上で可積分かつ**すべての $x \in [a, b]$ で $g(x) \ge 0$**（非負）ならば、ある $c \in [a, b]$ が存在して
   $$\int_a^b f(x)g(x)\,dx = f(c)\int_a^b g(x)\,dx.$$
:::

:::theorem 微積分の基本定理（前半・後半）
1. **前半（積分して微分すると元に戻る）**（[▶ 04a後編 1:41 から見る](video:calculus_04a_3@1:41)）：
   $f$ が $[a, b]$ 上でリーマン可積分であるとき、面積関数 $F(x) = \int_a^x f(t)\,dt$（$x \in [a, b]$）を定める。もし $f$ が点 $x \in [a, b]$ で**連続**ならば、$F$ は $x$ で微分可能であり、
   $$F'(x) = \frac{d}{dx}\int_a^x f(t)\,dt = f(x)$$
   が成り立つ（端点 $x = a, b$ では片側微分）。特に $f$ が $[a, b]$ 全体で連続ならば、$F$ は $f$ の原始関数（$C^1$ 級）を与える。
2. **後半（微分して積分すると端点の差になる）**（[▶ 04a後編 3:08 から見る](video:calculus_04a_3@3:08)）：
   $F$ が $[a, b]$ 上で微分可能であり、導関数 $f = F'$ が $[a, b]$ 上で**リーマン可積分**ならば、
   $$\int_a^b F'(x)\,dx = F(b) - F(a)$$
   が成り立つ。
:::

:::theorem ワイエルシュトラス置換の公式
$|x| < \pi$ の範囲で $t = \tan\frac{x}{2}$ とおくと、$\sin x, \cos x, dx$ はすべて $t$ の有理式で表される（[▶ 04b後編 0:22 から見る](video:calculus_04b_2@0:22)）：
$$\sin x = \frac{2t}{1 + t^2}, \qquad \cos x = \frac{1 - t^2}{1 + t^2}, \qquad dx = \frac{2\,dt}{1 + t^2}.$$
したがって、$\sin x$ と $\cos x$ の任意の有理式 $R(\sin x, \cos x)$ の積分は $t$ の有理関数の積分に帰着する。
:::

## 6. 導出・証明

### 6.1 細分の性質と可積分条件の証明

:::proof 細分の単調性と共通細分
まず、$P$ に 1 点 $c \in (x_{k-1}, x_k)$ を加えた細分 $Q = P \cup \{c\}$ で示す。
小区間 $I_k = [x_{k-1}, x_k]$ が $I_k' = [x_{k-1}, c]$ と $I_k'' = [c, x_k]$ に分かれる。部分集合の上限は全体の上限以下なので $M_k' \le M_k,\ M_k'' \le M_k$、よって
$$M_k'(c - x_{k-1}) + M_k''(x_k - c) \le M_k(c - x_{k-1} + x_k - c) = M_k \Delta x_k.$$
他の小区間の項は不変ゆえ $U(f, Q) \le U(f, P)$。同様に $m_k' \ge m_k,\ m_k'' \ge m_k$ より $L(f, P) \le L(f, Q)$。一般の細分 $Q \supset P$ は 1 点ずつ追加する帰納法より従う。

最後に任意の 2 つの分割 $P_1, P_2$ に対し、共通細分 $Q = P_1 \cup P_2$ をとれば $L(f, P_1) \le L(f, Q) \le U(f, Q) \le U(f, P_2)$ を得る。
:::

:::proof ダルブーの可積分条件
（$\Rightarrow$）$f$ が可積分とし $I = \underline{I}(f) = \overline{I}(f)$ とおく。任意の $\varepsilon > 0$ に対し、上限・下限の定義より $I - \frac{\varepsilon}{2} < L(f, P_1)$ なる $P_1$ と $U(f, P_2) < I + \frac{\varepsilon}{2}$ なる $P_2$ が存在する。共通細分 $P = P_1 \cup P_2$ をとれば
$$I - \frac{\varepsilon}{2} < L(f, P_1) \le L(f, P) \le U(f, P) \le U(f, P_2) < I + \frac{\varepsilon}{2}$$
より $U(f, P) - L(f, P) < \varepsilon$。

（$\Leftarrow$）任意の $\varepsilon > 0$ に対し仮定の分割 $P$ をとると $0 \le \overline{I}(f) - \underline{I}(f) \le U(f, P) - L(f, P) < \varepsilon$。これがすべての $\varepsilon > 0$ で成り立つため $\overline{I}(f) = \underline{I}(f)$ である。
:::

### 6.2 連続関数・単調関数の可積分性と基本性質の証明

:::proof 連続関数の可積分性（ハイネ＝カントールの定理による）
$f$ は有界閉区間 $[a, b]$ 上で連続なので、最大値・最小値の定理より $f$ は有界であり、各小区間 $I_i$ 上で最大値 $M_i = f(u_i)$ と最小値 $m_i = f(v_i)$（$u_i, v_i \in I_i$）を達成する（[▶ 04a中編 3:24 から見る](video:calculus_04a_2@3:24)）。

任意の $\varepsilon > 0$ をとる。**ハイネ＝カントールの定理**により $f$ は $[a, b]$ 上で**一様連続**なので、$\varepsilon' = \frac{\varepsilon}{2(b - a)} > 0$ に対してある $\delta > 0$ が存在し、
$$\forall x, y \in [a, b],\quad |x - y| < \delta \implies |f(x) - f(y)| < \frac{\varepsilon}{2(b - a)}.$$
自然数 $m$ を $\frac{b - a}{m} < \delta$ となるように選び（アルキメデスの性質）、$[a, b]$ の $m$ 等分分割 $P_m$ をとる。各小区間 $I_i$ で $|u_i - v_i| \le \frac{b-a}{m} < \delta$ なので $M_i - m_i = f(u_i) - f(v_i) < \frac{\varepsilon}{2(b - a)}$。ゆえに
$$U(f, P_m) - L(f, P_m) = \sum_{i=1}^{m} (M_i - m_i)\Delta x_i < \frac{\varepsilon}{2(b - a)} \sum_{i=1}^{m} \Delta x_i = \frac{\varepsilon}{2} < \varepsilon.$$
可積分条件より $f$ はリーマン可積分である。
:::

上の証明の手順を $f(x) = x^2$ on $[0, 1]$（$b - a = 1$）で数値確認してみましょう。目標 $\varepsilon = 0.1$ に対して証明どおり $\varepsilon' = \frac{\varepsilon}{2(b-a)} = 0.05$ とおきます。$[0, 1]$ 上で $|x^2 - y^2| = |x + y||x - y| \le 2|x - y|$ なので、$\delta = \frac{0.05}{2} = 0.025$ と選べば $|x - y| < 0.025 \implies |x^2 - y^2| < 0.05$ が成り立ちます。$\frac{1}{m} < 0.025$（$m > 40$）を満たす最小の自然数 $m = 41$ をとると、
$$U(f, P_{41}) - L(f, P_{41}) = \frac{1}{41} \approx 0.0244 < 0.05 = \frac{\varepsilon}{2} < 0.1$$
となり、証明の評価式どおりに $\frac{\varepsilon}{2}$ 未満へ収まります（なお $x^2$ では直接 $U - L = \frac{1}{m}$ が分かるため、緩い $\delta = 0.05,\ m = 21$ でも $\frac{1}{21} \approx 0.0476 < 0.1$ にはなります）。「ただの連続」では $\delta$ が点ごとに変わってしまい全区間共通の幅 $\frac{b-a}{m}$ が選べないため、**一様連続性**が不可欠です。

:::proof 単調関数の可積分性（望遠鏡和）
$f$ を $[a, b]$ 上で単調増加とする（単調減少なら $-f$ に帰着する）。$f(a) \le f(x) \le f(b)$ より有界。$f(a) = f(b)$ なら定数関数で自明なので $f(b) > f(a)$ とする。

$[a, b]$ の $m$ 等分分割 $P_m$（幅 $\Delta x_i = \frac{b-a}{m}$）をとると、単調増加性より $m_i = f(x_{i-1}),\ M_i = f(x_i)$ である。よって上限和と下限和の差は**望遠鏡和**で中間項が打ち消し合い、
$$U(f, P_m) - L(f, P_m) = \sum_{i=1}^{m} \bigl(f(x_i) - f(x_{i-1})\bigr)\frac{b - a}{m} = \bigl(f(b) - f(a)\bigr)\frac{b - a}{m}.$$
任意の $\varepsilon > 0$ に対し $m > \frac{(f(b) - f(a))(b - a)}{\varepsilon}$ なる自然数 $m$ を選べば $U - L < \varepsilon$。ゆえに可積分である。
:::

たとえば $[0, 1]$ 上の階段関数 $f(x) = 0$（$0 \le x < 1/2$）、$f(x) = 1$（$1/2 \le x \le 1$）は単調増加で不連続点をもちますが、$m = 10$ 等分で $U - L = (1 - 0)\cdot\frac{1}{10} = \frac{1}{10}$ となり、単調関数は不連続点が可算無限個あっても可積分です。

:::proof 定積分の単調性と絶対値不等式
- **単調性**：任意の分割 $P$ で $f(x) \le g(x)$ より $U(f, P) \le U(g, P)$。下限をとって $\overline{I}(f) \le \overline{I}(g)$、可積分性より $\int_a^b f \le \int_a^b g$。
- **絶対値不等式**：三角不等式 $||f(x)| - |f(y)|| \le |f(x) - f(y)|$ より各小区間で $M_i(|f|) - m_i(|f|) \le M_i(f) - m_i(f)$ となるため、$U(|f|, P) - L(|f|, P) \le U(f, P) - L(f, P)$ から $|f|$ も可積分である。さらに $-|f(x)| \le f(x) \le |f(x)|$ に単調性と線形性を適用して $-\int_a^b |f| \le \int_a^b f \le \int_a^b |f|$、すなわち $\left|\int_a^b f\right| \le \int_a^b |f|$ を得る。
:::

数値確認として、$[0, 1]$ で $x^3 \le x^2$ より $\int_0^1 x^3\,dx = \frac{1}{4} \le \frac{1}{3} = \int_0^1 x^2\,dx$ が成り立ち、また $[0, 2\pi]$ で $\left|\int_0^{2\pi} \sin x\,dx\right| = 0 < 4 = \int_0^{2\pi} |\sin x|\,dx$ となります。

### 6.3 積分の平均値定理・微積分の基本定理・ワイエルシュトラス置換の証明

:::proof 積分の平均値定理（重み付き版）
$g(x) \equiv 1$ とすれば通常の積分の平均値定理になる。$f$ は有界閉区間 $[a, b]$ 上で連続なので最小値 $m = \min_{[a,b]} f$ と最大値 $M = \max_{[a,b]} f$ をとる。仮定 **$g(x) \ge 0$** より $m g(x) \le f(x)g(x) \le M g(x)$ だから、単調性と線形性より
$$m \int_a^b g(x)\,dx \le \int_a^b f(x)g(x)\,dx \le M \int_a^b g(x)\,dx.$$
$\int_a^b g = 0$ なら両辺 $0$ で任意の $c \in [a, b]$ で成立。$\int_a^b g > 0$ なら両辺を割って $m \le \frac{\int_a^b fg}{\int_a^b g} \le M$ となり、$f$ の連続性と**中間値の定理**からこの値に等しい $f(c)$ を与える $c \in [a, b]$ が存在する。
:::

具体例として $f(x) = \sin x$ on $[0, \pi]$ では $\int_0^\pi \sin x\,dx = 2$、平均高さは $\sin c = \frac{2}{\pi} \approx 0.637$ で、$c = \arcsin(2/\pi) \approx 0.690$ および $\pi - \arcsin(2/\pi) \approx 2.451$ の 2 点が $[0, \pi]$ 内に存在します。

:::warning 注意 6.1：重み付き積分の平均値定理で $g \ge 0$ を外すと成り立たない
$[-1, 1]$ 上で $f(x) = x,\ g(x) = x$（$g$ が符号を変える）をとると、
$$\int_{-1}^{1} f(x)g(x)\,dx = \int_{-1}^{1} x^2\,dx = \frac{2}{3} \ne 0, \qquad \int_{-1}^{1} g(x)\,dx = \int_{-1}^{1} x\,dx = 0.$$
どんな $c \in [-1, 1]$ を選んでも右辺 $f(c)\int_{-1}^{1} g(x)\,dx = 0$ となり等式は成立しない。$g(x) \ge 0$（符号一定）は不可欠である。
:::

:::proof 微積分の基本定理（前半・後半）
**前半（$F'(x) = f(x)$）**：$f$ が点 $x \in (a, b)$ で連続とする（端点では片側で同様）。任意の $\varepsilon > 0$ に対し連続性より $\exists \delta > 0:\ |t - x| < \delta \implies |f(t) - f(x)| < \varepsilon$。$0 < |h| < \delta$（$x + h \in [a, b]$）のとき、区間の加法性より
$$\frac{F(x + h) - F(x)}{h} - f(x) = \frac{1}{h} \int_x^{x+h} \bigl(f(t) - f(x)\bigr)\,dt.$$
$h > 0$ のとき絶対値不等式より
$$\left|\frac{F(x + h) - F(x)}{h} - f(x)\right| \le \frac{1}{h}\int_x^{x+h} |f(t) - f(x)|\,dt \le \frac{1}{h} \cdot \varepsilon h = \varepsilon.$$
$h < 0$ でも $\int_x^{x+h} = -\int_{x+h}^x$ より同じく $\le \frac{1}{|h|}\cdot\varepsilon|h| = \varepsilon$。ゆえに $\lim_{h \to 0} \frac{F(x+h) - F(x)}{h} = f(x)$。

**後半（$\int_a^b F'(x)\,dx = F(b) - F(a)$）**：$[a, b]$ の任意の分割 $P\colon a = x_0 < \dots < x_m = b$ をとる。各小区間 $[x_{i-1}, x_i]$ で**ラグランジュの平均値の定理**を適用すると、ある $c_i \in (x_{i-1}, x_i)$ が存在し
$$F(b) - F(a) = \sum_{i=1}^{m} \bigl(F(x_i) - F(x_{i-1})\bigr) = \sum_{i=1}^{m} F'(c_i)\Delta x_i.$$
$F'$ の小区間での下限・上限を $m_i, M_i$ とすると $m_i \le F'(c_i) \le M_i$ より、すべての分割 $P$ に対して
$$L(F', P) \le F(b) - F(a) \le U(F', P).$$
上限・下限をとって $\underline{I}(F') \le F(b) - F(a) \le \overline{I}(F')$。仮定より $F'$ は可積分なので $\underline{I}(F') = \overline{I}(F') = \int_a^b F'(x)\,dx$、よって $\int_a^b F'(x)\,dx = F(b) - F(a)$。
:::

:::warning 注意 6.2：微積分の基本定理の「連続性」「可積分性」の仮定
- **前半で $f$ が不連続な点では $F$ は微分可能とは限らない**：$[-1, 1]$ 上の階段関数 $f(t) = 0$（$t < 0$）、$f(t) = 1$（$t \ge 0$）は可積分だが、面積関数 $F(x) = \int_{-1}^x f(t)\,dt$ は $x < 0$ で $0$、$x \ge 0$ で $x$ となり、原点 $x = 0$ で左微分係数 $0 \ne 1$（右微分係数）と折れ目ができて微分不可能である。
- **後半で「$F'$ が可積分」は自動ではない**：微分可能でも $F'$ が非有界になりリーマン可積分でない例（例：$F(x) = x^2\sin(1/x^2)$、$F(0) = 0$ は原点で微分可能 $F'(0) = 0$ だが $F'(x) = 2x\sin(1/x^2) - \frac{2}{x}\cos(1/x^2)$ は $x \to 0$ で非有界）が存在する。$F$ が $C^1$ 級なら $F'$ は連続ゆえ自動的に可積分となる。
:::

:::proof ワイエルシュトラス置換の導出
$|x| < \pi$ で $t = \tan\frac{x}{2}$ とおくと $1 + t^2 = \frac{1}{\cos^2(x/2)}$。倍角公式より
$$\sin x = 2\sin\frac{x}{2}\cos\frac{x}{2} = 2\tan\frac{x}{2}\cos^2\frac{x}{2} = \frac{2t}{1 + t^2},$$
$$\cos x = 2\cos^2\frac{x}{2} - 1 = \frac{2}{1 + t^2} - 1 = \frac{1 - t^2}{1 + t^2}.$$
また $x = 2\arctan t$ を微分して $dx = \frac{2\,dt}{1 + t^2}$ を得る。$x = \frac{\pi}{2}$ で検算すると $t = \tan\frac{\pi}{4} = 1$ であり、$\frac{2\cdot 1}{1+1} = 1 = \sin\frac{\pi}{2}$、$\frac{1-1}{1+1} = 0 = \cos\frac{\pi}{2}$ と一致する。
:::

## 7. 図解・グラフ

ダルブー和の収束・単調関数の望遠鏡和・微積分の基本定理・ワイエルシュトラス置換の幾何学的意味を 4 枚の図で確認します。

:::figure{src="figures/darboux_x2.svg" alt="f(x)=x^2 on [0,1] の m=4, 8, 16 等分に対する下限和 L(f, P_m) と上限和との差 U-L の長方形の比較図"}
図 7.1：$f(x) = x^2$（$[0, 1]$）の等分割における下限和（青）と上限和との差 $U - L$（橙）。$m = 4, 8, 16$ と細かくすると橙色の面積 $U - L = 1/m$ が $0$ に縮み、$L$ と $U$ がともに $1/3$ に収束する。
:::

:::figure{src="figures/monotone_telescope.svg" alt="単調増加関数の上限和と下限和の差のオレンジ色長方形を右端に寄せると、幅 (b-a)/m・高さ f(b)-f(a) の1本の帯に収まる図"}
図 7.2：不連続点（$x = 0.5$ での跳び）をもつ単調増加関数の望遠鏡和。各小区間の差の長方形をすべて右端へ平行移動すると、重なりなく 1 本の細い帯（幅 $\frac{b-a}{m}$、高さ $f(b) - f(a)$）に収まるため、$m \to \infty$ で面積は $0$ になる。
:::

:::figure{src="figures/ftc_strip.svg" alt="微積分の基本定理（前半）の幾何学的イメージ：面積関数 F(x) と幅 h の細い短冊 F(x+h)-F(x) が高さ f(x)±ε に挟まれる図"}
図 7.3：微積分の基本定理（前半）の幾何学的意味。幅 $h$ の短冊の面積 $F(x+h) - F(x)$ を幅 $h$ で割った平均高さは、$f$ の連続性により $f(x) \pm \varepsilon$ の帯に挟まれ、$h \to 0$ で $f(x)$ に収束する。
:::

:::figure{src="figures/weierstrass_circle.svg" alt="単位円 X^2+Y^2=1 上で点 A(-1,0) と点 P(cos x, sin x) を結ぶ直線が Y 軸と交わる点 T(0, t) で t=tan(x/2) となる幾何学図"}
図 7.4：ワイエルシュトラス置換の幾何学的意味。単位円 $X^2 + Y^2 = 1$ 上の点 $A(-1, 0)$ と $P(\cos x, \sin x)$ を結ぶ直線の傾きが $t = \tan(x/2)$（円周角は中心角 $x$ の半分）であり、直線 $Y = t(X + 1)$ と単位円の交点として有理パラメータ表示 $\left(\frac{1-t^2}{1+t^2}, \frac{2t}{1+t^2}\right)$ が得られる。
:::

## 8. 応用例

リーマン積分と微積分の基本定理は、原始関数が初等関数で書けない積分（$\int_0^x e^{-t^2}\,dt$ など）の存在を正当化し、[常微分方程式の入口](node:ode_intro)・[広義積分](node:improper_integral)・[重積分](node:multiple_integral)へと繋がる土台です。さらに「有理関数に帰着させる」という視点で積分計算全体を体系化できます。

### 8.1 微積分の基本定理の応用

:::example 例 8.1：基本定理と合成関数の微分
1. $F(x) = \int_1^x \log t\,dt$（$x > 0$）：$\log t$ は $(0, \infty)$ で連続なので、基本定理の前半より直ちに $F'(x) = \log x$（直接 $F(x) = x\log x - x + 1$ を微分しても一致する）。
2. $g(x) = \int_x^{2x} \frac{dt}{t}$（$x > 0$）（[▶ 04a後編 4:43 から見る](video:calculus_04a_3@4:43)）：
   $G(u) = \int_1^u \frac{dt}{t}$ とおくと $g(x) = G(2x) - G(x)$ であり、基本定理の前半と連鎖律より
   $$g'(x) = G'(2x)\cdot 2 - G'(x) = \frac{1}{2x} \cdot 2 - \frac{1}{x} = 0.$$
   $(0, \infty)$ 上で $g'(x) \equiv 0$ なので $g(x)$ は定数であり、$x = 1$ を代入して $g(x) = g(1) = \int_1^2 \frac{dt}{t} = \log 2 \approx 0.693$。たとえば $x = 5$ でも $\int_5^{10} \frac{dt}{t} = \log 10 - \log 5 = \log 2$ となり確かに $x$ に依らない。
:::

### 8.2 有理関数の積分の一般論と実戦例（第04b回 前編）

多項式の比 $R(x) = \frac{P(x)}{Q(x)}$（**有理関数**）の不定積分は、**どんな有理関数でも必ず初等関数（有理関数・$\log$・$\arctan$）で閉じる**という強力な性質をもちます。一般手順は次の 4 段階です（[▶ 04b前編 1:04 から見る](video:calculus_04b_1@1:04)）。

1. **多項式の割り算**：$\deg P \ge \deg Q$ なら割り算して多項式部分を切り離し、$\deg R_0 < \deg Q$ の**真分数式** $\frac{R_0(x)}{Q(x)}$ に帰着する。
2. **実数範囲での因数分解**：代数学の基本定理により、実係数多項式 $Q(x)$ は 1 次因子 $(x - a)^r$ と判別式 $D = p^2 - 4q < 0$ の既約 2 次因子 $(x^2 + px + q)^s$ の積に分解できる。
3. **部分分数分解（存在・一意性は主張）**（[▶ 04b前編 2:30 から見る](video:calculus_04b_1@2:30)）：$(x - a)^r$ に対して $\sum_{j=1}^r \frac{A_j}{(x-a)^j}$、$(x^2 + px + q)^s$ に対して $\sum_{j=1}^s \frac{B_j x + C_j}{(x^2 + px + q)^j}$ の和に一意に分解する。
4. **基本パーツの積分**：$\int \frac{dx}{x-a} = \log|x-a|$、$\int \frac{dx}{(x-a)^k} = -\frac{1}{(k-1)(x-a)^{k-1}}$（$k \ge 2$）。既約 2 次式（$k=1$）は分子を「分母の微分 $2x + p$ の定数倍 $+$ 定数」に分けて $\log(x^2 + px + q)$ と平方完成＋$\arctan$ に積分する（$k \ge 2$ は漸化式で $k=1$ へ下げる）。

:::example 例 8.2：$\displaystyle \int_0^1 \frac{dx}{x^3 + 1}$ の完全計算と検算
- **因数分解と部分分数分解**（[▶ 04b前編 3:50 から見る](video:calculus_04b_1@3:50)）：$x^3 + 1 = (x + 1)(x^2 - x + 1)$（2 次因子の判別式 $D = (-1)^2 - 4 = -3 < 0$ で既約）。
  $$\frac{1}{x^3 + 1} = \frac{A}{x + 1} + \frac{Bx + C}{x^2 - x + 1} \iff 1 = A(x^2 - x + 1) + (Bx + C)(x + 1).$$
  $x = -1$ 代入より $A = \frac{1}{3}$、$x^2$ 係数比較 $A + B = 0$ より $B = -\frac{1}{3}$、定数項比較 $A + C = 1$ より $C = \frac{2}{3}$（$x = 1$ 代入検算：左辺 $\frac{1}{2} = \frac{1/3}{2} + \frac{1/3}{1}$）。
- **2 次式の項の積分**（[▶ 04b前編 5:10 から見る](video:calculus_04b_1@5:10)）：分子を分母微分 $2x - 1$ に合わせて $-\frac{1}{3}x + \frac{2}{3} = -\frac{1}{6}(2x - 1) + \frac{1}{2}$ と分け、分母を $\left(x - \frac{1}{2}\right)^2 + \left(\frac{\sqrt{3}}{2}\right)^2$ と平方完成して、
  $$F(x) = \frac{1}{3}\log|x + 1| - \frac{1}{6}\log(x^2 - x + 1) + \frac{1}{\sqrt{3}}\arctan\left(\frac{2x - 1}{\sqrt{3}}\right).$$
- **仕上げと数値検算**（[▶ 04b前編 6:17 から見る](video:calculus_04b_1@6:17)）：$F(1) = \frac{\log 2}{3} + \frac{\pi}{6\sqrt{3}}$、$F(0) = -\frac{\pi}{6\sqrt{3}}$ より
  $$\int_0^1 \frac{dx}{x^3 + 1} = F(1) - F(0) = \frac{\log 2}{3} + \frac{\pi}{3\sqrt{3}} \approx 0.231 + 0.605 = 0.836.$$
  $[0, 1]$ で $\frac{1}{2} \le \frac{1}{x^3 + 1} \le 1$ なので定積分は $[0.5, 1.0]$ に入るべきであり、$0.836$ は妥当である。
:::

### 8.3 ワイエルシュトラス置換と無理関数の置換（第04b回 後編）

:::example 例 8.3：ワイエルシュトラス置換 $\displaystyle \int_0^{\pi/2} \frac{dx}{2 + \cos x}$
$t = \tan\frac{x}{2}$ とおくと $x\colon 0 \to \frac{\pi}{2} \implies t\colon 0 \to 1$（[▶ 04b後編 1:29 から見る](video:calculus_04b_2@1:29)）。
$$\begin{aligned}
\int_0^{\pi/2} \frac{dx}{2 + \cos x}
&= \int_0^1 \frac{1}{2 + \frac{1 - t^2}{1 + t^2}} \cdot \frac{2\,dt}{1 + t^2}
= \int_0^1 \frac{2\,dt}{t^2 + 3} \\
&= \left[\frac{2}{\sqrt{3}}\arctan\frac{t}{\sqrt{3}}\right]_0^1
= \frac{2}{\sqrt{3}} \cdot \frac{\pi}{6} = \frac{\pi}{3\sqrt{3}} \approx 0.605.
\end{aligned}$$
$[0, \pi/2]$ で $\frac{1}{3} \le \frac{1}{2+\cos x} \le \frac{1}{2}$ なので、区間幅 $\frac{\pi}{2}$ を掛けて $\frac{\pi}{6} \approx 0.524 \le I \le \frac{\pi}{4} \approx 0.785$ となり $0.605$ は範囲内にある。
:::

:::example 例 8.4：無理関数の代表的な 3 種類の置換
1. **根号を丸ごと置く（$t = \sqrt{ax + b}$ 型）**（[▶ 04b後編 2:43 から見る](video:calculus_04b_2@2:43)）：
   $\int_0^1 \frac{dx}{1 + \sqrt{x}}$ で $t = \sqrt{x}$（$x = t^2,\ dx = 2t\,dt,\ t\colon 0 \to 1$）とおくと
   $$\int_0^1 \frac{2t\,dt}{1 + t} = \int_0^1 \left(2 - \frac{2}{1 + t}\right)dt = \Bigl[2t - 2\log(1 + t)\Bigr]_0^1 = 2 - 2\log 2 \approx 0.614 \in [0.5, 1.0].$$
2. **三角置換（$\sqrt{a^2 - x^2}$ 型）**：
   $\int_0^1 \sqrt{1 - x^2}\,dx$ で $x = \sin\theta$（$\theta \in \left[-\frac{\pi}{2}, \frac{\pi}{2}\right]$ で $\cos\theta \ge 0$、$\theta\colon 0 \to \frac{\pi}{2}$）とおくと
   $$\int_0^{\pi/2} \cos^2\theta\,d\theta = \int_0^{\pi/2} \frac{1 + \cos 2\theta}{2}\,d\theta = \left[\frac{\theta}{2} + \frac{\sin 2\theta}{4}\right]_0^{\pi/2} = \frac{\pi}{4} \approx 0.785.$$
   （半径 $1$ の四分円の面積 $\frac{\pi}{4}$ と一致する。）
3. **オイラー置換（$\sqrt{x^2 + a}$ 型）**（[▶ 04b後編 3:52 から見る](video:calculus_04b_2@3:52)）：
   $\int_0^1 \frac{dx}{\sqrt{x^2 + 1}}$ で $t = x + \sqrt{x^2 + 1}$（$t > 0$）とおく。$\sqrt{x^2 + 1} = t - x$ の 2 乗より $x = \frac{t^2 - 1}{2t}$、$\sqrt{x^2 + 1} = \frac{t^2 + 1}{2t}$、$dx = \frac{t^2 + 1}{2t^2}\,dt$ となるため $\frac{dx}{\sqrt{x^2 + 1}} = \frac{dt}{t}$。区間 $t\colon 1 \to 1 + \sqrt{2}$ より
   $$\int_0^1 \frac{dx}{\sqrt{x^2 + 1}} = \int_1^{1+\sqrt{2}} \frac{dt}{t} = \log(1 + \sqrt{2}) \approx 0.881 \in [0.707, 1.0].$$
   （双曲線置換 $x = \sinh u$ でも同じ値 $\operatorname{arsinh}(1) = \log(1 + \sqrt{2})$ を得る。）
:::

:::warning 注意 8.1：置換積分における 3 つの典型ミス
1. **ワイエルシュトラス置換の定義域 $|x| < \pi$**：$t = \tan(x/2)$ は $x = \pm \pi$ で発散する。たとえば $\int_0^{2\pi} \frac{dx}{2 + \cos x}$ にそのまま $t = \tan(x/2)$ を代入すると $t\colon 0 \to 0$ で誤答 $0$ が出てしまう。対称性で $2\int_0^\pi$ に直し $t\colon 0 \to \infty$ と極限をとれば、正答 $\frac{2\pi}{\sqrt{3}} \approx 3.628$ を得る。
2. **三角置換での平方根の符号**：$\sqrt{1 - \sin^2\theta} = |\cos\theta|$ である。$x = \sin\theta$ は必ず $\theta \in [-\pi/2, \pi/2]$ に制限して $\cos\theta \ge 0$ を保証する。
3. **ヤコビアン $dx$ と積分区間の変換忘れ**：$dx$ の係数と積分区間の両端を同時に変換し、最後に被積分関数の最大・最小による区間評価で検算する習慣をつける。
:::

### 8.4 数値一覧と Python 検算

| 対象 | 厳密値 | 小数近似（3桁） | 区間評価（単調性チェック） |
| --- | --- | --- | --- |
| $\int_0^1 x^2\,dx$ | $\frac{1}{3}$ | $0.333$ | $m=4$ で $L = 0.219 \le \frac{1}{3} \le 0.469 = U$ |
| $\int_0^\pi \sin x\,dx$ | $2$ | $2.000$ | 平均高さ $\sin c = \frac{2}{\pi} \approx 0.637$（$c \approx 0.690, 2.451$） |
| $\int_0^1 \frac{dx}{x^3 + 1}$ | $\frac{\log 2}{3} + \frac{\pi}{3\sqrt{3}}$ | $0.836$ | $\frac{1}{2} \le f(x) \le 1 \implies [0.500, 1.000]$ |
| $\int_0^{\pi/2} \frac{dx}{2 + \cos x}$ | $\frac{\pi}{3\sqrt{3}}$ | $0.605$ | $\frac{1}{3} \le f(x) \le \frac{1}{2} \implies [0.524, 0.785]$ |
| $\int_0^1 \frac{dx}{1 + \sqrt{x}}$ | $2 - 2\log 2$ | $0.614$ | $\frac{1}{2} \le f(x) \le 1 \implies [0.500, 1.000]$ |
| $\int_0^1 \sqrt{1 - x^2}\,dx$ | $\frac{\pi}{4}$ | $0.785$ | 半径 $1$ の四分円の面積と一致 |
| $\int_0^1 \frac{dx}{\sqrt{x^2 + 1}}$ | $\log(1 + \sqrt{2})$ | $0.881$ | $\frac{1}{\sqrt{2}} \le f(x) \le 1 \implies [0.707, 1.000]$ |

:::code{lang="python" title="Python（sympy）でダルブー和と定積分を確かめる"}
```python
import sympy as sp

x = sp.Symbol("x", real=True)

# 1. f(x) = x^2 on [0, 1] のダルブー和の収束
for m in [2, 4, 8, 16, 41]:
    L = sum(sp.Rational(i - 1, m) ** 2 / m for i in range(1, m + 1))
    U = sum(sp.Rational(i, m) ** 2 / m for i in range(1, m + 1))
    print(f"m={m:2d}: L={float(L):.5f}, U={float(U):.5f}, U-L={U - L} ({float(U - L):.5f})")

# 2. 有理関数・ワイエルシュトラス置換・無理関数の厳密積分
integrals = [
    ("1/(x^3+1) on [0,1]",          sp.integrate(1 / (x**3 + 1), (x, 0, 1))),
    ("1/(2+cos x) on [0,pi/2]",     sp.integrate(1 / (2 + sp.cos(x)), (x, 0, sp.pi / 2))),
    ("1/(1+sqrt(x)) on [0,1]",      sp.integrate(1 / (1 + sp.sqrt(x)), (x, 0, 1))),
    ("sqrt(1-x^2) on [0,1]",        sp.integrate(sp.sqrt(1 - x**2), (x, 0, 1))),
    ("1/sqrt(x^2+1) on [0,1]",      sp.integrate(1 / sp.sqrt(x**2 + 1), (x, 0, 1))),
]
for name, val in integrals:
    sval = sp.simplify(val)
    print(f"{name:26s} = {sval}  (~ {float(sval.evalf()):.6f})")
```
:::

## 9. 演習問題と解答

問 1〜3 は第04a回の確認問題（[▶ 04a後編 6:04 から見る](video:calculus_04a_3@6:04)）、問 4〜6 は第04b回の確認問題（[▶ 04b後編 5:05 から見る](video:calculus_04b_2@5:05)）、問 7〜8 は本テキストの追加演習です。まず自力で手を動かしてから解答を開いてください。

:::exercise{id="q1"} 問1（ダルブー和による直接計算：第04a回 確認問題1）
関数 $f(x) = x$ を閉区間 $[0, 1]$ 上で考える。$[0, 1]$ の $m$ 等分分割 $P_m$ に対し、上限和 $U(f, P_m)$・下限和 $L(f, P_m)$・および差 $U(f, P_m) - L(f, P_m)$ を求めよ。さらに、これを用いて $f$ が $[0, 1]$ 上でリーマン可積分であることと $\int_0^1 x\,dx = \frac{1}{2}$ を示せ（$m = 5$ での具体的な値も確認せよ）。

:::solution
$f(x) = x$ は $[0, 1]$ 上で単調増加なので、各小区間 $\left[\frac{i-1}{m}, \frac{i}{m}\right]$（$i = 1, \dots, m$、幅 $\frac{1}{m}$）において $m_i = \frac{i-1}{m},\ M_i = \frac{i}{m}$ である。等差数列の和 $\sum_{i=1}^m i = \frac{m(m+1)}{2}$ より、
$$U(f, P_m) = \sum_{i=1}^{m} \frac{i}{m} \cdot \frac{1}{m} = \frac{1}{2} + \frac{1}{2m}, \qquad L(f, P_m) = \sum_{i=1}^{m} \frac{i-1}{m} \cdot \frac{1}{m} = \frac{1}{2} - \frac{1}{2m}.$$
したがって差は $U(f, P_m) - L(f, P_m) = \frac{1}{m}$。任意の $\varepsilon > 0$ に対し $m > 1/\varepsilon$ をとれば $U - L < \varepsilon$ なので可積分であり、$L(f, P_m) \le \int_0^1 x\,dx \le U(f, P_m)$ で $m \to \infty$ としてはさみうちの原理より $\int_0^1 x\,dx = \frac{1}{2}$ を得る。

$m = 5$ では $U(f, P_5) = \frac{3}{5} = 0.6$、$L(f, P_5) = \frac{2}{5} = 0.4$、差は $\frac{1}{5} = 0.2$ となり確かに $\frac{1}{2}$ を挟んでいる。
:::
:::

:::exercise{id="q2"} 問2（微積分の基本定理と合成関数の微分：第04a回 確認問題2）
次の微分を計算せよ。
$$\frac{d}{dx}\int_0^{x^2} \sin t\,dt.$$

:::solution
$F(u) = \int_0^u \sin t\,dt$ とおくと、$\sin t$ は $\mathbb{R}$ 全体で連続なので微積分の基本定理（前半）より $F'(u) = \sin u$ である。求める関数は合成関数 $F(x^2)$ なので、連鎖律より
$$\frac{d}{dx}\int_0^{x^2} \sin t\,dt = F'(x^2) \cdot (x^2)' = 2x\sin(x^2).$$
（別解による検算：$\int_0^{x^2} \sin t\,dt = 1 - \cos(x^2)$ を直接微分しても $2x\sin(x^2)$ を得る。）
:::
:::

:::exercise{id="q3"} 問3（1 点だけ値が異なる関数の可積分性：第04a回 確認問題3）
閉区間 $[0, 1]$ 上の関数 $f$ を $f(1/2) = 1$、$x \ne 1/2$ で $f(x) = 0$ と定める。$f$ が $[0, 1]$ 上でリーマン可積分であり、$\int_0^1 f(x)\,dx = 0$ となることをダルブー和で示せ。

:::solution
$[0, 1]$ の $m$ 等分分割 $P_m$（幅 $\frac{1}{m}$）を考える。どの小区間にも $x \ne 1/2$ なる点が含まれるためすべての $i$ で $m_i = 0$、よって $L(f, P_m) = 0$。一方、点 $x = 1/2$ を含む小区間は、内部に入るとき 1 個、分点と重なるときでも高々 2 個である。それらの小区間でのみ $M_i = 1$、他は $0$ だから、
$$0 \le U(f, P_m) \le 2 \cdot \frac{1}{m} = \frac{2}{m}.$$
任意の $\varepsilon > 0$ に対し $m > \frac{2}{\varepsilon}$ をとれば $U - L \le \frac{2}{m} < \varepsilon$ となるため可積分であり、$0 \le \int_0^1 f(x)\,dx \le \frac{2}{m}$ より $m \to \infty$ として $\int_0^1 f(x)\,dx = 0$ を得る。
:::
:::

:::exercise{id="q4"} 問4（ワイエルシュトラス置換による不定積分：第04b回 確認問題1）
$|x| < \pi$ かつ $x \ne -\frac{\pi}{2}$ の範囲で、次の不定積分を計算し、微分して検算せよ。
$$\int \frac{dx}{1 + \sin x}.$$

:::solution
$t = \tan\frac{x}{2}$ とおくと $\sin x = \frac{2t}{1+t^2},\ dx = \frac{2\,dt}{1+t^2}$ より
$$\int \frac{dx}{1 + \sin x} = \int \frac{2\,dt}{t^2 + 2t + 1} = \int \frac{2\,dt}{(t + 1)^2} = -\frac{2}{t + 1} + C = -\frac{2}{1 + \tan(x/2)} + C.$$
**微分による検算**：
$$\frac{d}{dx}\left(-\frac{2}{1 + \tan(x/2)}\right) = \frac{2}{(1 + \tan(x/2))^2} \cdot \frac{1}{2\cos^2(x/2)} = \frac{1}{(\cos(x/2) + \sin(x/2))^2} = \frac{1}{1 + \sin x}.$$
:::
:::

:::exercise{id="q5"} 問5（有理関数の部分分数分解による定積分：第04b回 確認問題2）
次の定積分を計算せよ。
$$\int_2^3 \frac{dx}{x^2 - 1}.$$

:::solution
部分分数分解 $\frac{1}{x^2 - 1} = \frac{1}{2}\left(\frac{1}{x - 1} - \frac{1}{x + 1}\right)$ より、区間 $[2, 3]$ で
$$\int_2^3 \frac{dx}{x^2 - 1} = \frac{1}{2}\left[\log\frac{x - 1}{x + 1}\right]_2^3 = \frac{1}{2}\left(\log\frac{1}{2} - \log\frac{1}{3}\right) = \frac{1}{2}\log\frac{3}{2} \approx 0.203.$$
区間 $[2, 3]$ で $\frac{1}{8} = 0.125 \le \frac{1}{x^2 - 1} \le \frac{1}{3} \approx 0.333$ なので、$0.203$ はこの範囲内に収まっている。
:::
:::

:::exercise{id="q6"} 問6（無理関数の置換 $t = \sqrt{x+1}$：第04b回 確認問題3）
次の定積分を計算せよ。
$$\int_0^3 \frac{dx}{1 + \sqrt{x + 1}}.$$

:::solution
$t = \sqrt{x + 1}$ とおくと $x = t^2 - 1,\ dx = 2t\,dt$、区間は $t\colon 1 \to 2$。よって
$$\int_0^3 \frac{dx}{1 + \sqrt{x + 1}} = \int_1^2 \frac{2t\,dt}{1 + t} = \int_1^2 \left(2 - \frac{2}{1 + t}\right)dt = \Bigl[2t - 2\log(1 + t)\Bigr]_1^2 = 2 - 2\log\frac{3}{2} \approx 1.189.$$
区間 $[0, 3]$（幅 $3$）で $\frac{1}{3} \le \frac{1}{1+\sqrt{x+1}} \le \frac{1}{2}$ より積分値は $[1.0, 1.5]$ に入るべきであり、$1.189$ は妥当である。
:::
:::

:::exercise{id="q7"} 問7（上下端とも動く積分と非初等関数の微分）
実数 $x$ に対して $G(x) = \displaystyle \int_x^{x^2} e^{-t^2}\,dt$ と定める。

1. $e^{-t^2}$ の原始関数は初等関数で表せないが、$G(x)$ がすべての実数 $x$ で微分可能である理由を述べ、$G'(x)$ を求めよ。
2. $G'(0)$ と $G'(1)$ の値を求めよ。

:::solution
1. $f(t) = e^{-t^2}$ は $\mathbb{R}$ 全体で連続なので任意の有界閉区間上で可積分である。$F(u) = \int_0^u e^{-t^2}\,dt$ とおくと基本定理（前半）より $F$ は $\mathbb{R}$ 全体で微分可能で $F'(u) = e^{-u^2}$。区間の加法性より $G(x) = F(x^2) - F(x)$ だから、連鎖律より $G$ は $\mathbb{R}$ 全体で微分可能であり
   $$G'(x) = 2x e^{-x^4} - e^{-x^2}.$$
2. $G'(0) = 0 - e^0 = -1$、$G'(1) = 2e^{-1} - e^{-1} = \frac{1}{e} \approx 0.368$。（なお $G(0) = G(1) = 0$ であり、ロルの定理から $(0, 1)$ 内に $G'(c) = 0$ となる点が存在する。）
:::
:::

:::exercise{id="q8"} 問8（既約 2 次式を含む有理関数の定積分）
次の定積分を計算し、区間評価で検算せよ。
$$\int_0^1 \frac{x + 2}{x^2 + 2x + 2}\,dx.$$

:::solution
分母 $x^2 + 2x + 2 = (x + 1)^2 + 1$ は判別式 $D = 4 - 8 = -4 < 0$ で既約である。分母の微分 $2x + 2$ に合わせて分子を $x + 2 = \frac{1}{2}(2x + 2) + 1$ と分けると、
$$\begin{aligned}
\int_0^1 \frac{x + 2}{x^2 + 2x + 2}\,dx
&= \frac{1}{2}\Bigl[\log(x^2 + 2x + 2)\Bigr]_0^1 + \Bigl[\arctan(x + 1)\Bigr]_0^1 \\
&= \frac{1}{2}\log\frac{5}{2} + \arctan 2 - \frac{\pi}{4} \approx 0.780.
\end{aligned}$$
**区間評価による検算**：$f(x) = \frac{x + 2}{x^2 + 2x + 2}$ の導関数は $f'(x) = \frac{-(x^2 + 4x + 2)}{(x^2 + 2x + 2)^2} < 0$（$x \in [0, 1]$）なので $f$ は単調減少であり、$0.6 = f(1) \le f(x) \le f(0) = 1.0$。よって積分値は $[0.6, 1.0]$ の範囲に入らねばならず、$0.780$ は確かに中央付近に収まっている。
:::
:::

## 10. 関連する知識ノード

- **このテキストが扱う中心ノード**：[リーマン積分と微積分の基本定理](node:riemann_integral)・[積分計算の技法](node:integration_techniques)
- **前提となるノード・テキスト**：[実数の完備性](node:real_number_completeness)・[ε-δ 論法](node:epsilon_delta)・[連続関数の性質](node:continuous_function)・[平均値の定理](node:mean_value_theorem)・[連続関数と微分の基本定理](text:calc_02_continuity_mvt)・[テイラー展開とマクローリン展開](text:calc_03_taylor)
- **次に進むノード**：[広義積分](node:improper_integral)（第05回）・[ガウス積分](node:gaussian_integral)・[ガンマ関数とベータ関数](node:gamma_beta)・[一様収束と極限の交換](node:uniform_convergence)（第06回）・[重積分](node:multiple_integral)・[常微分方程式の入口](node:ode_intro)

:::note 第04回のまとめ
この回の全体を 6 つの核に集約します（[▶ 04b後編 7:31 から見る](video:calculus_04b_2@7:31)）。

1. **リーマン積分の定義**：有界閉区間 $[a, b]$ 上の有界関数 $f$ に対し、細分の性質 $L(P_1) \le U(P_2)$ から下積分 $\underline{I} \le \overline{I}$ が定まる。$\underline{I} = \overline{I}$ のとき可積分（反例：ディリクレ関数）。
2. **可積分条件**：$\forall \varepsilon > 0,\ \exists P:\ U(f, P) - L(f, P) < \varepsilon$。ハイネ＝カントールの一様連続性で「連続関数は可積分」、望遠鏡和で「単調関数は可積分」が示される。
3. **積分の平均値定理**：$f$ 連続なら $\int_a^b f = f(c)(b - a)$。重み付き版では $g \ge 0$ の非負条件を外せない。
4. **微積分の基本定理**：前半は「$f$ 可積分＋点 $x$ で連続 $\Rightarrow \frac{d}{dx}\int_a^x f(t)\,dt = f(x)$」、後半は「$F$ 微分可能＋$F'$ 可積分 $\Rightarrow \int_a^b F'(x)\,dx = F(b) - F(a)$」。
5. **有理関数の積分は必ず初等関数で閉じる**：「割り算 → 実数因数分解 → 部分分数分解 → $\log$ と平方完成＋$\arctan$」の 4 手順。
6. **置換による有理化**：三角関数の有理式はワイエルシュトラス置換 $t = \tan(x/2)$（$|x| < \pi$）、無理関数は $t = \sqrt{ax+b}$・三角置換 $x = \sin\theta$・オイラー置換 $t = x + \sqrt{x^2+a}$ で有理関数に帰着できる。
:::
