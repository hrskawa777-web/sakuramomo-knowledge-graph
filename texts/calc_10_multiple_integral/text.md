1変数の[リーマン積分](node:riemann_integral)では、区間 $[a, b]$ を細かな短冊に分けて曲線の下の「面積」を定義しました。同じ発想を平面上の長方形や一般の図形へ広げれば、曲面 $z = f(x, y)$ の下にできる立体の「体積」を**2重積分**（さらに空間領域で**3重積分**）として厳密に定義できます。そして実際の計算では、**フビニの定理**によって重積分を1変数積分の繰り返し（**累次積分**）へ落とし込みます。

このテキストは講義動画（第10回 前編・中編・後編）の内容を、動画を見なくても読めるように組み直したものです。各節の「▶」から、動画の対応する場面へ移動できます。

## 1. 学習目的

この章を終えたとき、次のことができるようになるのが目標です。

1. 長方形 $R = [a, b] \times [c, d]$ の格子分割を用いて**上限和・下限和（ダルブー和）**と2重積分を定義し、具体例 $f(x, y) = x + y$ の可積分性を計算で示せる。
2. **面積 0（ジョルダン測度 0）**と**面積確定な集合**の意味を説明でき、連続関数のグラフが面積 0 になる理由と、2次元ディリクレ集合のような非面積確定集合の存在を述べられる。
3. **フビニの定理**（ダルブー和の挟み撃ちによる証明を含む）を用いて、長方形・縦線型領域・横線型領域上の2重積分を累次積分で計算できる。
4. 領域を図示して縦線型と横線型を読み替え、$\int_0^1 \int_y^1 e^{x^2}\,dx\,dy$ のように**積分順序を交換しないと解けない積分**を計算できる。
5. 3重積分を3段の累次積分で計算し、$f \equiv 1$ として立体の体積を求められる。
6. 正値関数の**広義2重積分**（近似列 $K_m$ によらない極限）を理解し、フビニの反例 $\frac{x^2 - y^2}{(x^2 + y^2)^2}$ で順序交換が破綻する原因（$\iint |f| = \infty$）を説明できる。

:::note 講義動画との対応
- 前編（長方形上の2重積分・ダルブー和・面積確定な集合）：[▶ 前編 0:33 から見る](video:calculus_10_1@0:33)
- 中編（フビニの定理・縦線型と横線型・順序交換・3重積分）：[▶ 中編 0:10 から見る](video:calculus_10_2@0:10)
- 後編（広義2重積分・フビニの反例・確認問題）：[▶ 後編 0:05 から見る](video:calculus_10_3@0:05)
:::

## 2. 前提知識

次の内容を使います。あやふやなところがあれば、先にリンク先の知識ノードを確認してください。

- **リーマン積分とダルブー和・一様連続性**（[リーマン積分と微積分の基本定理](node:riemann_integral)、第04回）：1変数の上限和・下限和の仕組みと「閉区間上の連続関数は一様連続」が、そのまま2次元へ拡張されます。
- **置換積分・基本的な不定積分**（[置換積分・部分積分・有理関数の積分](node:integration_techniques)）：順序交換後の $\int x e^{x^2}\,dx$ や $\int y\sin(y^2)\,dy$、$\int \frac{dx}{1+x^2} = \arctan x$ で使います。
- **1変数の広義積分**（[広義積分](node:improper_integral)、第05回）：$\int_0^1 x^{-p}\,dx$ が $p < 1$ で収束・$p \ge 1$ で発散する事実を、広義2重積分の収束例とフビニの反例の解析で使います。
- **実数の連続性**（[実数の連続性](node:real_number_completeness)、第01回）：正値関数の広義2重積分が近似列によらないことの根拠に、単調増加列の上限を使います。
- **多変数の連続関数と有界閉集合**（[偏微分と全微分](node:total_differential)、第07回）：長方形や面積確定な閉領域上の連続関数の一様連続性の背景になります。

## 3. 具体例：四角柱で体積を挟む（$f(x, y) = x + y$ のダルブー和）

一般論に入る前に、単位正方形 $R = [0, 1]^2$ 上の平面 $f(x, y) = x + y$ の下にできる体積を、四角柱の和で上下から挟んでみましょう（[▶ 前編 2:20 から見る](video:calculus_10_1@2:20)）。

まず縦横を $m = 2$ 等分すると、1辺 $\frac{1}{2}$、面積 $\frac{1}{4}$ の小正方形が 4 つできます。$f(x, y) = x + y$ は $x, y$ ともに増加するので、各小正方形の最小値 $m_{ij}$ は左下角、最大値 $M_{ij}$ は右上角でとります。

| 小正方形 | 左下角の最小値 $m_{ij}$ | 右上角の最大値 $M_{ij}$ |
| :--- | :---: | :---: |
| $[0, \frac{1}{2}] \times [0, \frac{1}{2}]$ | $0$ | $1$ |
| $[\frac{1}{2}, 1] \times [0, \frac{1}{2}]$ | $\frac{1}{2}$ | $\frac{3}{2}$ |
| $[0, \frac{1}{2}] \times [\frac{1}{2}, 1]$ | $\frac{1}{2}$ | $\frac{3}{2}$ |
| $[\frac{1}{2}, 1] \times [\frac{1}{2}, 1]$ | $1$ | $2$ |

各面積 $\frac{1}{4}$ を掛けて足すと、下限和 $L_2$ と上限和 $U_2$ は
$$L_2 = \frac{1}{4}\left(0 + \frac{1}{2} + \frac{1}{2} + 1\right) = \frac{1}{2}, \qquad U_2 = \frac{1}{4}\left(1 + \frac{3}{2} + \frac{3}{2} + 2\right) = \frac{3}{2}$$
となり、差は $U_2 - L_2 = 1$ です。平面 $z = x + y$ は中心 $(\frac{1}{2}, \frac{1}{2}, 1)$ に関して点対称（$f(1-x, 1-y) = 2 - f(x, y)$）なので平均高さは $1$、真の体積は $1$ であり、たしかに $\frac{1}{2} \le 1 \le \frac{3}{2}$ とど真ん中を挟んでいます。

さらに分割を $m = 4$ 等分（16 個、各面積 $\frac{1}{16}$）にすると $L_4 = \frac{3}{4},\ U_4 = \frac{5}{4}$（差 $\frac{1}{2}$）、一般の $m \times m$ 等分では $U_m - L_m = \frac{2}{m} \to 0$ となり、サンドイッチの隙間が $0$ に潰れて体積がただ 1 つに確定します（[▶ 前編 3:37 から見る](video:calculus_10_1@3:37)）。

## 4. 定義・基本概念

### 4.1 長方形上の2重積分（ダルブー和）と3重積分

[▶ 前編 0:33 から見る](video:calculus_10_1@0:33) / [▶ 前編 1:25](video:calculus_10_1@1:25)

:::definition 長方形上の2重積分とダルブーの可積分条件
長方形 $R = [a, b] \times [c, d]$ 上で有界な関数 $f(x, y)$ を考える。$[a, b]$ の分割 $a = x_0 < x_1 < \dots < x_m = b$ と $[c, d]$ の分割 $c = y_0 < y_1 < \dots < y_n = d$ の組 $P$ により、$R$ を $mn$ 個の小長方形 $R_{ij} := [x_{i-1}, x_i] \times [y_{j-1}, y_j]$（面積 $|R_{ij}| = \Delta x_i\,\Delta y_j$）に分ける。

各 $R_{ij}$ 上で $M_{ij} := \sup_{R_{ij}} f,\ m_{ij} := \inf_{R_{ij}} f$ とおき、
$$U(f, P) := \sum_{i=1}^m \sum_{j=1}^n M_{ij} |R_{ij}| \quad (\text{上限和}), \qquad L(f, P) := \sum_{i=1}^m \sum_{j=1}^n m_{ij} |R_{ij}| \quad (\text{下限和})$$
と定める。任意の2分割 $P, Q$ に対し共通細分をとれば $L(f, P) \le U(f, Q)$ だから、常に下積分 $\sup_P L(f, P) \le \inf_P U(f, P)$（上積分）が成り立つ。両者が一致するとき $f$ は $R$ 上で**リーマン可積分**であるといい、共通の値を
$$\iint_R f(x, y)\,dx\,dy := \sup_P L(f, P) = \inf_P U(f, P)$$
と書く。1変数と同じく、$f$ が $R$ 上で可積分であるための必要十分条件（**ダルブーの可積分条件**）は、
$$\forall \varepsilon > 0,\quad \exists P \quad \text{s.t.} \quad U(f, P) - L(f, P) < \varepsilon$$
である。
:::

線型性 $\iint_R (\alpha f + \beta g) = \alpha \iint_R f + \beta \iint_R g$ や単調性（$f \le g \implies \iint_R f \le \iint_R g$）は1変数と同様に成り立ちます。

同じ定義を直方体 $[a, b] \times [c, d] \times [p, q]$ の小直方体分割（体積 $\Delta x_i \Delta y_j \Delta z_k$）へ広げたものが**3重積分** $\iiint_V f(x, y, z)\,dx\,dy\,dz$ です（[▶ 中編 6:01 から見る](video:calculus_10_2@6:01)）。特に $f \equiv 1$ とおけば、立体 $V$ の体積は $\mathrm{Vol}(V) = \iiint_V 1\,dx\,dy\,dz$ で与えられます。

### 4.2 面積 0（ジョルダン測度 0）と面積確定な集合

[▶ 前編 5:30 から見る](video:calculus_10_1@5:30)

円板や三角形など長方形以外の有界集合 $D \subset \mathbb{R}^2$ 上で積分を定義するには、$D$ を包む長方形 $R$ をとり、$D$ の外側では $0$ になる延長関数 $g$ を積分します。その際、境界 $\partial D$ での不連続性が積分の可否を壊さない条件が「面積確定」です。

:::definition 面積 0（ジョルダン測度 0）・面積確定・一般の有界集合上の2重積分
1. **面積 0（ジョルダン測度 0）**：有界集合 $E \subset \mathbb{R}^2$ が、任意の $\varepsilon > 0$ に対して有限個の長方形 $I_1, \dots, I_N$ で覆われ（$E \subset \bigcup_{k=1}^N I_k$）かつ面積の和 $\sum_{k=1}^N |I_k| < \varepsilon$ とできるとき、$E$ は**面積 0（ジョルダン測度 0）**であるという。
2. **面積確定**：有界集合 $D \subset \mathbb{R}^2$ の境界 $\partial D$ が面積 0 であるとき、$D$ は**面積確定**（Jordan measurable）であるという。
3. **一般の有界集合上の2重積分**：面積確定な有界集合 $D$ を含む長方形 $R$ 上で
   $$g(x, y) := \begin{cases} f(x, y) & ((x, y) \in D) \\ 0 & ((x, y) \in R \setminus D) \end{cases}$$
   とおく。$g$ が $R$ 上で可積分のとき $f$ は $D$ 上で可積分であるといい、$\displaystyle\iint_D f(x, y)\,dx\,dy := \iint_R g(x, y)\,dx\,dy$ と定める（$R$ の選び方によらない）。特に $f \equiv 1$ とした値が $D$ の面積 $|D|$ である。
:::

:::warning 面積確定でない集合の例（2次元ディリクレ集合）
$D = ([0, 1] \cap \mathbb{Q})^2$（$x, y$ ともに有理数の点の集合）では、どんなに小さな長方形の中にも $D$ の点と外側の点の両方が入るため、境界 $\partial D$ が正方形 $[0, 1]^2$ 全体（面積 $1$）になってしまいます。よって $f \equiv 1$ の延長関数に対しても常に $U = 1,\ L = 0$ となり、リーマン2重積分では面積が定義できません（こうした集合を扱うのがルベーグ積分です）。
:::

### 4.3 縦線型・横線型領域

[▶ 中編 2:31 から見る](video:calculus_10_2@2:31)

:::definition 縦線型領域・横線型領域
- **縦線型領域**（$x$-単純領域）：閉区間 $[a, b]$ 上の連続関数 $\varphi_1(x) \le \varphi_2(x)$ により
  $$D = \{(x, y) \in \mathbb{R}^2 : a \le x \le b,\quad \varphi_1(x) \le y \le \varphi_2(x)\}$$
  と表される領域。
- **横線型領域**（$y$-単純領域）：閉区間 $[c, d]$ 上の連続関数 $\psi_1(y) \le \psi_2(y)$ により
  $$D = \{(x, y) \in \mathbb{R}^2 : c \le y \le d,\quad \psi_1(y) \le x \le \psi_2(y)\}$$
  と表される領域。
:::

### 4.4 広義2重積分（正値関数の近似列）

[▶ 後編 0:05 から見る](video:calculus_10_3@0:05)

領域 $D$ が非有界（例：$\mathbb{R}^2$ 全体や第1象限）であったり、被積分関数 $f$ が境界や原点付近で非有界（例：$1/\sqrt{xy}$）であったりすると、通常のリーマン2重積分はそのまま適用できません。

:::definition 広義2重積分（正値関数と絶対可積分関数）
1. **正値関数 $f \ge 0$**：領域 $D$ を内側から埋め尽くす有界・面積確定な集合の増加列 $K_1 \subset K_2 \subset \cdots$（$\bigcup_{m=1}^\infty K_m = D$ かつ任意の有界閉部分集合 $E \subset D$ が十分大きい $K_m$ に含まれる列）をとり、
   $$\iint_D f(x, y)\,dx\,dy := \lim_{m \to \infty} \iint_{K_m} f(x, y)\,dx\,dy$$
   と定める。極限が有限値として存在するとき広義可積分、$+\infty$ のとき発散という。
2. **符号が変わる一般の関数 $f$**：正の部分 $f_+ = \max(f, 0)$ と負の部分 $f_- = \max(-f, 0)$ に対し $\iint_D |f| = \iint_D f_+ + \iint_D f_- < \infty$（**絶対可積分**）であるとき、$\iint_D f := \iint_D f_+ - \iint_D f_-$ と定める。
:::

## 5. 定理・公式

### 5.1 連続関数の可積分性とグラフの面積 0

:::theorem 連続関数の可積分性とグラフの面積 0
[▶ 前編 6:49 から見る](video:calculus_10_1@6:49)

1. 長方形 $R = [a, b] \times [c, d]$ 上の連続関数は $R$ 上で可積分である。
2. 閉区間 $[a, b]$ 上の連続関数 $y = \varphi(x)$ のグラフ $\{(x, \varphi(x)) : a \le x \le b\}$ は**面積 0（ジョルダン測度 0）**である（$x = \psi(y)$ も同様）。
3. したがって縦線型領域・横線型領域や円板・三角形はすべて面積確定であり、面積確定な有界閉集合 $D$ 上の連続関数は $D$ 上で可積分である。
:::

### 5.2 フビニの定理（累次積分）

:::theorem フビニの定理（長方形版・一般領域版・3重積分）
[▶ 中編 0:10 から見る](video:calculus_10_2@0:10)

1. **長方形版**：$f$ が $R = [a, b] \times [c, d]$ 上で可積分であり、各 $x \in [a, b]$ に対して内側の1変数積分 $F(x) := \int_c^d f(x, y)\,dy$ が存在するとき、$F$ は $[a, b]$ 上で可積分であり、
   $$\iint_R f(x, y)\,dx\,dy = \int_a^b \left(\int_c^d f(x, y)\,dy\right) dx$$
   が成り立つ。各 $y \in [c, d]$ で $\int_a^b f(x, y)\,dx$ が存在すれば逆順の $\int_c^d \left(\int_a^b f(x, y)\,dx\right) dy$ とも一致する。
2. **縦線型・横線型領域版**：連続関数 $f$ に対し、縦線型領域 $D = \{a \le x \le b,\ \varphi_1(x) \le y \le \varphi_2(x)\}$ および横線型領域 $D = \{c \le y \le d,\ \psi_1(y) \le x \le \psi_2(y)\}$ でそれぞれ
   $$\iint_D f\,dx\,dy = \int_a^b \left(\int_{\varphi_1(x)}^{\varphi_2(x)} f(x, y)\,dy\right) dx = \int_c^d \left(\int_{\psi_1(y)}^{\psi_2(y)} f(x, y)\,dx\right) dy$$
3. **長方形限定の変数分離公式**：長方形 $R = [a, b] \times [c, d]$ 上で $f(x, y) = g(x) h(y)$ のとき、
   $$\iint_R g(x) h(y)\,dx\,dy = \left(\int_a^b g(x)\,dx\right)\left(\int_c^d h(y)\,dy\right)$$
   （※三角形など斜めの領域では使えない！）
4. **3重積分**：$V = \{a \le x \le b,\ \varphi_1(x) \le y \le \varphi_2(x),\ \psi_1(x, y) \le z \le \psi_2(x, y)\}$ 上の連続関数 $f$ は3段の累次積分で計算でき、特に $0 \le z \le g(x, y)$ の立体の体積は $\iiint_V 1\,dz\,dy\,dx = \iint_D g(x, y)\,dx\,dy$ に一致する。
:::

### 5.3 広義2重積分の近似列非依存性とトネリ・フビニの定理

:::theorem 広義2重積分の近似列非依存性と順序交換（トネリ・フビニの定理・主張）
1. **近似列の独立性**：$f \ge 0$ のとき、広義2重積分 $\lim_{m \to \infty} \iint_{K_m} f\,dx\,dy$ の極限（$+\infty$ を含む）は、増加近似列 $\{K_m\}$ の選び方によらない。
2. **広義積分での順序交換（トネリ・フビニ）**：広義2重積分において累次積分の順序交換が保証されるのは、
   - **$f \ge 0$ であるとき（トネリの定理）**、または
   - **$\iint_D |f|\,dx\,dy < \infty$（絶対可積分）であるとき（フビニの定理）**
   である。
:::

1 の性質は、次回の第11回（[変数変換とヤコビアン](node:change_of_variables)）でガウス積分 $\int_{-\infty}^\infty e^{-x^2}\,dx = \sqrt{\pi}$ や $B(p, q) = \frac{\Gamma(p)\Gamma(q)}{\Gamma(p+q)}$ を証明する際、「正方形列による極限と円板列による極限が一致する」根拠としてそのまま使われます。

:::warning 広義積分で $|f|$ が可積分でないと順序交換が破綻する
[▶ 後編 3:32 から見る](video:calculus_10_3@3:32)

有界閉領域上の連続関数ならフビニの定理で自由に順序交換できますが、**非有界な点を含む広義2重積分では無条件に順序交換してはいけません**。反例 $f(x, y) = \dfrac{x^2 - y^2}{(x^2 + y^2)^2}$ は $[0, 1]^2$ の原点付近で正負両側へ激しく発散し、$\iint_{[0,1]^2} |f|\,dx\,dy = \infty$ であるため、先に $y$ で積分すると $+\frac{\pi}{4}$、先に $x$ で積分すると $-\frac{\pi}{4}$ と符号まで逆転してしまいます（第6節 6.3）。
:::

## 6. 導出・証明

### 6.1 $f(x, y) = x + y$ の可積分性と連続関数グラフの面積 0

:::proof $f(x, y) = x + y$ の $m \times m$ 等分による可積分性の証明
$R = [0, 1]^2$ を $m \times m$ 等分した小正方形 $R_{ij} = \left[\frac{i-1}{m}, \frac{i}{m}\right] \times \left[\frac{j-1}{m}, \frac{j}{m}\right]$（$1 \le i, j \le m$、面積 $\frac{1}{m^2}$）上で、$M_{ij} = \frac{i}{m} + \frac{j}{m}$、$m_{ij} = \frac{i-1}{m} + \frac{j-1}{m}$。したがってどの小正方形でも
$$M_{ij} - m_{ij} = \frac{1}{m} + \frac{1}{m} = \frac{2}{m}$$
小正方形は $m^2$ 個、各面積は $\frac{1}{m^2}$ だから
$$U_m - L_m = \sum_{i=1}^m \sum_{j=1}^m \frac{2}{m} \cdot \frac{1}{m^2} = \frac{2}{m} \cdot \frac{1}{m^2} \cdot m^2 = \frac{2}{m} \xrightarrow{m \to \infty} 0$$
よって任意の $\varepsilon > 0$ に対し $m > 2/\varepsilon$ と選べば $U_m - L_m < \varepsilon$ となり、$f$ は可積分である。

（$m = 4$ での直接検算：右上角の高さの総和は $\sum_{i=1}^4 \sum_{j=1}^4 \frac{i+j}{4} = \frac{4\cdot 10 + 4\cdot 10}{4} = 20$、各面積 $\frac{1}{16}$ を掛けて $U_4 = \frac{20}{16} = \frac{5}{4}$。差 $\frac{2}{4} = \frac{1}{2}$ を引けば $L_4 = \frac{3}{4}$ となり $\frac{3}{4} \le 1 \le \frac{5}{4}$。）∎
:::

:::proof 閉区間上の連続関数のグラフは面積 0（ジョルダン測度 0）
[▶ 前編 6:49 から見る](video:calculus_10_1@6:49)

$\varphi: [a, b] \to \mathbb{R}$ が連続のとき、ハイネ＝カントールの定理（[連続関数の基本定理](node:continuous_function)）より $\varphi$ は $[a, b]$ 上で一様連続である。任意の $\varepsilon > 0$ に対し、ある $\delta > 0$ が存在して $|x - x'| < \delta \implies |\varphi(x) - \varphi(x')| < \dfrac{\varepsilon}{2(b - a)}$ となる。

$[a, b]$ を幅 $\Delta x_i = \frac{b-a}{m} < \delta$ となるように $m$ 等分し、各小区間 $[x_{i-1}, x_i]$ 上の最大値 $M_i$・最小値 $m_i$ をとれば $M_i - m_i \le \frac{\varepsilon}{2(b-a)} < \frac{\varepsilon}{b-a}$ である。グラフは $m$ 個の長方形 $[x_{i-1}, x_i] \times [m_i, M_i]$ にすっぽり覆われ、その総面積は
$$\sum_{i=1}^m (M_i - m_i)\,\Delta x_i < \frac{\varepsilon}{b - a} \sum_{i=1}^m \Delta x_i = \varepsilon$$
よってグラフは面積 0 である。（例：直線 $y = x$（$0 \le x \le 1$）は $m \times m$ 等分で対角線上の $m$ 個の正方形に覆われ、総面積は $m \cdot \frac{1}{m^2} = \frac{1}{m} \to 0$。円の上半分 $y = \sqrt{1 - x^2}$ も連続関数のグラフなので面積 0、ゆえに円板は面積確定である。）∎
:::

### 6.2 フビニの定理（長方形版）の証明

:::proof フビニの定理（ダルブー和の挟み撃ち）
[▶ 中編 0:10 から見る](video:calculus_10_2@0:10)

長方形 $R = [a, b] \times [c, d]$ の分割 $P$（$x$ 分割 $P_x$ と $y$ 分割 $P_y$ の組）をとる。小長方形 $R_{ij} = [x_{i-1}, x_i] \times [y_{j-1}, y_j]$ 上では、すべての $(x, y) \in R_{ij}$ に対して $m_{ij} \le f(x, y) \le M_{ij}$ である。

1. **$y$ で積分して $j$ で足す**：$x \in [x_{i-1}, x_i]$ を固定し、上の不等式を $y$ について $[y_{j-1}, y_j]$ で積分して $j = 1, \dots, n$ にわたり足すと、
   $$\sum_{j=1}^n m_{ij}\,\Delta y_j \le F(x) = \int_c^d f(x, y)\,dy \le \sum_{j=1}^n M_{ij}\,\Delta y_j$$
2. **$x$ で下限・上限をとり $\Delta x_i$ を掛けて足す**：左辺・右辺は区間 $[x_{i-1}, x_i]$ 上で定数だから、$F$ の $[x_{i-1}, x_i]$ 上の下限 $m_i(F)$・上限 $M_i(F)$ に対して
   $$\sum_{j=1}^n m_{ij}\,\Delta y_j \le m_i(F) \le M_i(F) \le \sum_{j=1}^n M_{ij}\,\Delta y_j$$
   各辺に $\Delta x_i$ を掛けて $i = 1, \dots, m$ で足すと、
   $$L(f, P) \le L(F, P_x) \le U(F, P_x) \le U(f, P)$$
3. **極限で挟み撃ち**：$f$ は可積分ゆえ、任意の $\varepsilon > 0$ に対し $U(f, P) - L(f, P) < \varepsilon$ となる分割 $P$ がとれる。上の不等式から $U(F, P_x) - L(F, P_x) < \varepsilon$ なので $F$ も $[a, b]$ 上で可積分であり、しかも $\iint_R f$ と $\int_a^b F(x)\,dx$ がともに $[L(f, P), U(f, P)]$ に含まれるため両者は完全に一致する。∎
:::

### 6.3 広義2重積分の近似列非依存性とフビニの反例

**正値関数の近似列非依存性の方針**：$f \ge 0$ のとき、増加列 $K_1 \subset K_2 \subset \cdots$ に沿う積分値 $I_m := \iint_{K_m} f$ は単調増加なので上限 $I := \sup_m I_m \in [0, \infty]$ に収束する（[実数の連続性](node:real_number_completeness)）。別の増加列 $\{L_n\}$（極限 $J$）をとっても、各有界閉近似 $K_m$ はある十分大きい $L_{n(m)}$ に含まれるから $I_m \le J_{n(m)} \le J$、よって $I \le J$。対称性より $J \le I$ なので $I = J$ である。

:::proof フビニの反例：$f(x, y) = \dfrac{x^2 - y^2}{(x^2 + y^2)^2}$ の両順序計算と $\iint |f| = \infty$
[▶ 後編 2:20 から見る](video:calculus_10_3@2:20) / [▶ 後編 3:32 から見る](video:calculus_10_3@3:32)

1. **先に $y$、次に $x$**：$x > 0$ を固定し商の微分で確かめると、
   $$\frac{\partial}{\partial y}\!\left(\frac{y}{x^2 + y^2}\right) = \frac{1\cdot(x^2 + y^2) - y(2y)}{(x^2 + y^2)^2} = \frac{x^2 - y^2}{(x^2 + y^2)^2} = f(x, y)$$
   よって $\displaystyle\int_0^1 f(x, y)\,dy = \left[\frac{y}{x^2 + y^2}\right]_0^1 = \frac{1}{1 + x^2}$、外側を積分して
   $$\int_0^1 \left(\int_0^1 f(x, y)\,dy\right) dx = \int_0^1 \frac{dx}{1 + x^2} = \Bigl[\arctan x\Bigr]_0^1 = +\frac{\pi}{4} \approx +0.785$$
2. **先に $x$、次に $y$**：$f(y, x) = -f(x, y)$ より $\frac{\partial}{\partial x}\!\left(\frac{-x}{x^2 + y^2}\right) = f(x, y)$。よって $y > 0$ で $\int_0^1 f(x, y)\,dx = -\frac{1}{1 + y^2}$ となり、
   $$\int_0^1 \left(\int_0^1 f(x, y)\,dx\right) dy = \int_0^1 \frac{-dy}{1 + y^2} = -\frac{\pi}{4} \approx -0.785$$
   となり $+\frac{\pi}{4} \neq -\frac{\pi}{4}$ で食い違う。
3. **原因の初等的証明（$\iint_{[0,1]^2} |f| = \infty$）**：帯 $W = \{(x, y) : 0 < x \le 1,\ 0 < y < x/2\}$ に着目する。商の微分より
   $$\frac{\partial f}{\partial y}(x, y) = \frac{-2y(3x^2 - y^2)}{(x^2 + y^2)^3}$$
   であり、$W$ 上では $3x^2 - y^2 > 3x^2 - \frac{x^2}{4} = \frac{11}{4}x^2 > 0$ ゆえ $\frac{\partial f}{\partial y} < 0$（$y$ について減少）。したがって $W$ 上では常に
   $$|f(x, y)| = f(x, y) \ge f\!\left(x, \frac{x}{2}\right) = \frac{x^2 - x^2/4}{(x^2 + x^2/4)^2} = \frac{(3/4)x^2}{(25/16)x^4} = \frac{12}{25 x^2}$$
   これを $y$ で $0$ から $x/2$ まで積分すると幅 $\frac{x}{2}$ が掛かって $\int_0^{x/2} |f|\,dy \ge \frac{6}{25 x}$。さらに $x$ で $\varepsilon \to 1$ まで積分すると
   $$\iint_{W \cap \{x \ge \varepsilon\}} |f|\,dx\,dy \ge \frac{6}{25} \int_\varepsilon^1 \frac{dx}{x} = \frac{6}{25}(-\log\varepsilon) \xrightarrow{\varepsilon \to +0} +\infty$$
   （第05回の $p = 1$ の発散）。よって $\iint_{[0,1]^2} |f| = \infty$ であり、フビニの定理の仮定を満たさない。（なお第11回の極座標を使うと $f = \frac{\cos 2\theta}{r^2}$ となり、面積要素 $r\,dr\,d\theta$ を掛けても $\int \frac{dr}{r}$ 型に発散することが一目で分かる。）∎
:::

## 7. 図解・グラフ

:::figure{src="figures/darboux_and_jordan.svg" alt="z = x + y の 4×4 ダルブー上限和の 3D 柱と面積確定な上半円板の格子分割図"}
**図1** 左は $[0, 1]^2$ 上の $z = x + y$ に対する $m = 4$ の上限和 $U_4 = 5/4$（赤ワイヤーフレームが真の平面）。右は上半円板 $D$ の格子分割。内部（緑）では連続、外部（灰）では $0$ であり、境界 $\partial D$ をまたぐ黄色セルの面積和が $0$ に潰れるため $D$ は面積確定になる。
:::

:::figure{src="figures/vertical_horizontal_order.svg" alt="三角形 0 <= y <= x <= 1 の順序交換図とレンズ領域 x^2 <= y <= x の両順序読み替え図"}
**図2** 左は三角形 $0 \le y \le x \le 1$。元の横線型 $y \le x \le 1$（赤破線）を縦線型 $0 \le y \le x$（緑実線）に読み替えることで $\int_0^1 \int_y^1 e^{x^2}\,dx\,dy$ が解ける。右は確認問題2のレンズ領域 $x^2 \le y \le x$。縦に切れば $x^2 \le y \le x$、横に切れば $y \le x \le \sqrt{y}$ となる。
:::

:::figure{src="figures/paraboloid_and_tetrahedron.svg" alt="放物面 z = x^2 + y^2 の下の立体と単位四面体 x + y + z <= 1 の 3D 図"}
**図3** 3重積分の2つの立体。左は $[0, 1]^2$ 上で $0 \le z \le x^2 + y^2$ の立体（体積 $V = 2/3$、4隅の高さ $0, 1, 1, 2$）。右は確認問題3の単位四面体 $x + y + z \le 1,\ x,y,z \ge 0$（体積 $1/6$、重心 $(1/4, 1/4, 1/4)$）。
:::

:::figure{src="figures/fubini_counterexample.svg" alt="フビニの反例 (x^2-y^2)/(x^2+y^2)^2 の正負分布と帯 0 < y < x/2 および 1/sqrt(xy) の 2 通りの近似列の図"}
**図4** 左はフビニの反例 $f = \frac{x^2-y^2}{(x^2+y^2)^2}$。$y < x$ で赤（正）、$y > x$ で青（負）に激しく発散し、斜線の帯 $0 < y < x/2$ だけで $\iint |f| = \infty$ となる。右は正値関数 $1/\sqrt{xy}$ に対する正方形列 $[\varepsilon, 1]^2$ と長方形列 $[\varepsilon, 1]\times[\varepsilon^2, 1]$。どちらも同じ極限 $4$ に収束する。
:::

## 8. 応用例

### 8.1 長方形・三角形・順序交換の計算例

:::example 例1（長方形上の両順序と変数分離）：$\displaystyle\iint_{[0,1]\times[0,2]} xy^2\,dx\,dy$
[▶ 中編 1:23 から見る](video:calculus_10_2@1:23)

1. **先に $y$、次に $x$**：内側（$x$ は定数）は $\int_0^2 xy^2\,dy = x\left[\frac{y^3}{3}\right]_0^2 = \frac{8}{3}x$。外側は $\int_0^1 \frac{8}{3}x\,dx = \frac{8}{3}\cdot\frac{1}{2} = \frac{4}{3}$。
2. **先に $x$、次に $y$**：内側は $\int_0^1 xy^2\,dx = y^2\left[\frac{x^2}{2}\right]_0^1 = \frac{1}{2}y^2$。外側は $\int_0^2 \frac{1}{2}y^2\,dy = \frac{1}{2}\cdot\frac{8}{3} = \frac{4}{3}$。
3. **変数分離検算（長方形限定）**：$\left(\int_0^1 x\,dx\right)\left(\int_0^2 y^2\,dy\right) = \frac{1}{2}\cdot\frac{8}{3} = \frac{4}{3}$。
:::

:::example 例2（縦線型・横線型の両計算）：三角形 $D = \{0 \le y \le x \le 1\}$ 上の $\displaystyle\iint_D xy\,dx\,dy$
[▶ 中編 2:31 から見る](video:calculus_10_2@2:31)

1. **縦線型（$0 \le x \le 1,\ 0 \le y \le x$）**：$\int_0^1 \left(\int_0^x xy\,dy\right) dx = \int_0^1 \frac{x^3}{2}\,dx = \left[\frac{x^4}{8}\right]_0^1 = \frac{1}{8}$。
2. **横線型（$0 \le y \le 1,\ y \le x \le 1$）**：$\int_0^1 \left(\int_y^1 xy\,dx\right) dy = \int_0^1 \frac{y - y^3}{2}\,dy = \frac{1}{2}\left[\frac{y^2}{2} - \frac{y^4}{4}\right]_0^1 = \frac{1}{8}$。
3. **対称性検算**：正方形 $[0, 1]^2$ 全体では $\left(\int_0^1 x\,dx\right)\left(\int_0^1 y\,dy\right) = \frac{1}{4}$。$f(x, y) = xy$ は $y = x$ に関して対称なので下側の三角形はそのちょうど半分の $\frac{1}{8}$。
:::

:::example 例3（順序交換しないと解けない名例）：$\displaystyle\int_0^1 \left(\int_y^1 e^{x^2}\,dx\right) dy$
[▶ 中編 4:16 から見る](video:calculus_10_2@4:16)

内側の $\int e^{x^2}\,dx$ は初等関数で表せない。$e^{x^2}$ は有界閉領域上で連続なので、フビニの定理で順序交換する。

1. **領域の読み取り**：$0 \le y \le 1$ かつ $y \le x \le 1$ より三角形 $0 \le y \le x \le 1$（図2 左）。
2. **縦線型へ読み替え**：$0 \le x \le 1,\ 0 \le y \le x$。
3. **計算**：
   $$\int_0^1 \left(\int_0^x e^{x^2}\,dy\right) dx = \int_0^1 x e^{x^2}\,dx = \frac{1}{2}\int_0^1 e^u\,du = \frac{e - 1}{2} \approx 0.859$$
   （$u = x^2$ と置換。微分検算：$\left(\frac{1}{2}e^{x^2}\right)' = x e^{x^2}$。数値検算：三角形の面積 $\frac{1}{2}$ 上で $1 \le e^{x^2} \le e$ ゆえ $0.5 \le I \le \frac{e}{2} \approx 1.36$ に収まる。）
:::

### 8.2 3重積分と広義2重積分の計算例

:::example 例4（3重積分）：$[0, 1]^2$ 上で $0 \le z \le x^2 + y^2$ の立体の体積
[▶ 中編 6:46 から見る](video:calculus_10_2@6:46)

$$V = \int_0^1 \int_0^1 \int_0^{x^2+y^2} 1\,dz\,dy\,dx = \int_0^1 \int_0^1 (x^2 + y^2)\,dy\,dx = \int_0^1 \left(x^2 + \frac{1}{3}\right) dx = \frac{1}{3} + \frac{1}{3} = \frac{2}{3}$$
線型性と対称性から $\iint x^2 + \iint y^2 = \frac{1}{3} + \frac{1}{3} = \frac{2}{3}$ とも一致し、4隅の最大高さ $2$（直方体の体積 $2$）のちょうど $\frac{1}{3}$ にあたる（図3 左）。
:::

:::example 例5（広義2重積分）：$(0, 1]^2$ 上の $\displaystyle\iint_{(0,1]^2} \frac{dx\,dy}{\sqrt{xy}}$ を2通りの近似列で計算
[▶ 後編 1:14 から見る](video:calculus_10_3@1:14)

$f(x, y) = \frac{1}{\sqrt{xy}} > 0$ は $x = 0,\ y = 0$ で発散するが正値なので近似列によらない。
1. **正方形列 $K_\varepsilon = [\varepsilon, 1]^2$（$\varepsilon \to +0$）**：$\int_\varepsilon^1 x^{-1/2}\,dx = \bigl[2\sqrt{x}\bigr]_\varepsilon^1 = 2 - 2\sqrt{\varepsilon}$ より、変数分離で $(2 - 2\sqrt{\varepsilon})^2 \to 2^2 = 4$。
2. **偏らせた長方形列 $L_\varepsilon = [\varepsilon, 1] \times [\varepsilon^2, 1]$**：$y$ 側は $\bigl[2\sqrt{y}\bigr]_{\varepsilon^2}^1 = 2 - 2\varepsilon$ となり、$(2 - 2\sqrt{\varepsilon})(2 - 2\varepsilon) \to 2 \cdot 2 = 4$ で完全一致する（$\varepsilon = 0.01$ でそれぞれ $3.24$ と $3.564$、図4 右）。
:::

### 8.3 Python（sympy）で累次積分・順序交換・フビニの反例を確かめる

:::code{lang="python" title="Python（sympy）で重積分・順序交換・フビニの反例を検算する"}
```python
import sympy as sp

x, y, z = sp.symbols("x y z", real=True)

print("例1 長方形       =", sp.integrate(x * y**2, (y, 0, 2), (x, 0, 1)))
print("例2 三角形       =", sp.integrate(x * y, (y, 0, x), (x, 0, 1)))
print("例3 順序交換     =", sp.integrate(sp.exp(x**2), (y, 0, x), (x, 0, 1)))
print("例4 放物面体積   =", sp.integrate(1, (z, 0, x**2 + y**2), (y, 0, 1), (x, 0, 1)))
print("問3 単位四面体   =", sp.integrate(x, (z, 0, 1 - x - y), (y, 0, 1 - x), (x, 0, 1)))

fF = (x**2 - y**2) / (x**2 + y**2) ** 2
print("フビニ反例 dy→dx =", sp.integrate(sp.integrate(fF, (y, 0, 1)), (x, 0, 1)))
print("フビニ反例 dx→dy =", sp.integrate(sp.integrate(fF, (x, 0, 1)), (y, 0, 1)))
```
:::

これを実行すると、上から順に `4/3`、`1/8`、`-1/2 + E/2`、`2/3`、`1/24`、およびフビニの反例の `pi/4` と `-pi/4` が出力されます。

## 9. 演習問題と解答

まず自分で解いてから、「解答を見る」を開いてください。問1〜問3 は講義の確認問題です（出題：[▶ 後編 4:58 から見る](video:calculus_10_3@4:58)、解答：問1 [▶ 後編 5:45](video:calculus_10_3@5:45)・問2 [▶ 後編 6:44](video:calculus_10_3@6:44)・問3 [▶ 後編 8:06](video:calculus_10_3@8:06)）。問4〜問7 は理解を深めるための追加問題です。

:::exercise{id="q1"} 問1（講義の確認問題1：順序交換）
累次積分 $\displaystyle\int_0^1 \left(\int_x^1 \sin(y^2)\,dy\right) dx$ を、積分順序を交換して求めよ。

:::solution
**答え：$\dfrac{1 - \cos 1}{2} \approx 0.230$。**

元の範囲は $0 \le x \le 1,\ x \le y \le 1$ なので、領域は直線 $y = x$ より上側の三角形 $0 \le x \le y \le 1$。これを横線型（$0 \le y \le 1,\ 0 \le x \le y$）へ読み替えて順序交換すると、
$$\int_0^1 \left(\int_0^y \sin(y^2)\,dx\right) dy = \int_0^1 y\sin(y^2)\,dy$$
$u = y^2$（$du = 2y\,dy,\ u: 0 \to 1$）と置換して
$$\frac{1}{2}\int_0^1 \sin u\,du = \frac{1}{2}\Bigl[-\cos u\Bigr]_0^1 = \frac{1 - \cos 1}{2} \approx 0.230$$
（数値検算：$\cos 1 \approx 0.540$ より $0.230$。三角形の面積 $\frac{1}{2}$、$0 \le \sin(y^2) \le \sin 1 \approx 0.841$ なので $0 < I < \frac{0.841}{2} \approx 0.421$ に収まる。）
:::
:::

:::exercise{id="q2"} 問2（講義の確認問題2：縦線型・横線型の両順序計算）
放物線 $y = x^2$ と直線 $y = x$ に囲まれた領域 $D = \{(x, y) : x^2 \le y \le x\}$ 上で、$\displaystyle\iint_D (x + y)\,dx\,dy$ を縦線型・横線型の両方の順序で計算せよ。

:::solution
**答え：$\dfrac{3}{20}$。**

交点は $x^2 = x \implies x(x - 1) = 0$ より $(0, 0)$ と $(1, 1)$（図2 右）。

1. **縦線型（$0 \le x \le 1,\ x^2 \le y \le x$）**：
   $$\int_{x^2}^x (x + y)\,dy = \left[xy + \frac{y^2}{2}\right]_{x^2}^x = \frac{3}{2}x^2 - x^3 - \frac{1}{2}x^4$$
   $$\int_0^1 \left(\frac{3}{2}x^2 - x^3 - \frac{1}{2}x^4\right) dx = \frac{1}{2} - \frac{1}{4} - \frac{1}{10} = \frac{10 - 5 - 2}{20} = \frac{3}{20}$$
2. **横線型（$0 \le y \le 1,\ y \le x \le \sqrt{y}$）**：
   $$\int_y^{\sqrt{y}} (x + y)\,dx = \left[\frac{x^2}{2} + yx\right]_y^{\sqrt{y}} = \frac{y}{2} + y^{3/2} - \frac{3}{2}y^2$$
   $$\int_0^1 \left(\frac{y}{2} + y^{3/2} - \frac{3}{2}y^2\right) dy = \frac{1}{4} + \frac{2}{5} - \frac{1}{2} = \frac{5 + 8 - 10}{20} = \frac{3}{20}$$
:::
:::

:::exercise{id="q3"} 問3（講義の確認問題3：単位四面体上の3重積分）
単位四面体 $V = \{(x, y, z) : x + y + z \le 1,\ x, y, z \ge 0\}$ 上で、3重積分 $\displaystyle\iiint_V x\,dx\,dy\,dz$ を求めよ。

:::solution
**答え：$\dfrac{1}{24}$。**

積分範囲は $0 \le x \le 1,\ 0 \le y \le 1 - x,\ 0 \le z \le 1 - x - y$。内側から順に計算すると、
1. $z$ 積分：$\int_0^{1-x-y} x\,dz = x(1 - x - y)$
2. $y$ 積分：$\int_0^{1-x} x\bigl((1 - x) - y\bigr)\,dy = x\left[(1 - x)y - \frac{y^2}{2}\right]_0^{1-x} = \frac{1}{2}x(1 - x)^2$
3. $x$ 積分：
   $$\frac{1}{2}\int_0^1 (x - 2x^2 + x^3)\,dx = \frac{1}{2}\left(\frac{1}{2} - \frac{2}{3} + \frac{1}{4}\right) = \frac{1}{2}\cdot\frac{6 - 8 + 3}{12} = \frac{1}{24}$$

**幾何学的な別解検算**：単位四面体の体積は $\frac{1}{6}$、4頂点の重心は $\left(\frac{1}{4}, \frac{1}{4}, \frac{1}{4}\right)$ だから、「重心の $x$ 座標 $\times$ 体積」$= \frac{1}{4} \times \frac{1}{6} = \frac{1}{24}$ と一致する（図3 右）。
:::
:::

:::exercise{id="q4"} 問4（曲線境界での順序交換）
累次積分 $\displaystyle\int_0^1 \left(\int_{\sqrt{y}}^1 \cos(x^3)\,dx\right) dy$ を、積分順序を交換して求めよ。

:::solution
**答え：$\dfrac{\sin 1}{3} \approx 0.280$。**

元の範囲は $0 \le y \le 1$ かつ $\sqrt{y} \le x \le 1$（すなわち $y \le x^2$）。縦線型に読み替えると $0 \le x \le 1,\ 0 \le y \le x^2$ である。順序交換して計算すると、
$$\int_0^1 \left(\int_0^{x^2} \cos(x^3)\,dy\right) dx = \int_0^1 x^2 \cos(x^3)\,dx$$
$u = x^3$（$du = 3x^2\,dx,\ u: 0 \to 1$）と置換すれば
$$\frac{1}{3}\int_0^1 \cos u\,du = \frac{1}{3}\Bigl[\sin u\Bigr]_0^1 = \frac{\sin 1}{3} \approx 0.280$$
:::
:::

:::exercise{id="q5"} 問5（長方形上の変数分離）
長方形 $R = [0, 1] \times \left[0, \dfrac{\pi}{2}\right]$ 上の2重積分 $\displaystyle\iint_R x\cos y\,dx\,dy$ を求めよ。

:::solution
**答え：$\dfrac{1}{2}$。**

長方形領域上で被積分関数が $x$ の関数と $y$ の関数の積に分かれるため、変数分離公式より
$$\iint_R x\cos y\,dx\,dy = \left(\int_0^1 x\,dx\right)\left(\int_0^{\pi/2} \cos y\,dy\right) = \frac{1}{2} \cdot \Bigl[\sin y\Bigr]_0^{\pi/2} = \frac{1}{2}\cdot 1 = \frac{1}{2}$$
:::
:::

:::exercise{id="q6"} 問6（3重積分の計算）
空間領域 $V = \{(x, y, z) : 0 \le x \le 1,\ 0 \le y \le 1 - x,\ 0 \le z \le x + y\}$ 上で、3重積分 $\displaystyle\iiint_V z\,dx\,dy\,dz$ を求めよ。

:::solution
**答え：$\dfrac{1}{8}$。**

内側から順に積分する。
1. $z$ 積分：$\int_0^{x+y} z\,dz = \frac{1}{2}(x + y)^2$
2. $y$ 積分：$\frac{1}{2}\int_0^{1-x} (x + y)^2\,dy = \frac{1}{2}\left[\frac{(x + y)^3}{3}\right]_{y=0}^{y=1-x} = \frac{1}{6}(1 - x^3)$
3. $x$ 積分：$\frac{1}{6}\int_0^1 (1 - x^3)\,dx = \frac{1}{6}\left(1 - \frac{1}{4}\right) = \frac{1}{6}\cdot\frac{3}{4} = \frac{1}{8}$
:::
:::

:::exercise{id="q7"} 問7（広義2重積分の収束条件）
$p > 0,\ q > 0$ に対し、領域 $D = (0, 1]^2$ 上の広義2重積分 $\displaystyle\iint_{(0,1]^2} \frac{dx\,dy}{x^p y^q}$ が収束するための $p, q$ の条件と、収束するときの値を求めよ。

:::solution
**答え：$p < 1$ かつ $q < 1$ のときに限り収束し、値は $\dfrac{1}{(1 - p)(1 - q)}$。**

被積分関数は正値なので、正方形の増加列 $K_\varepsilon = [\varepsilon, 1]^2$（$\varepsilon \to +0$）で計算すればよい。変数分離より
$$\iint_{[\varepsilon, 1]^2} x^{-p} y^{-q}\,dx\,dy = \left(\int_\varepsilon^1 x^{-p}\,dx\right)\left(\int_\varepsilon^1 y^{-q}\,dy\right)$$
第05回の $p$-積分より、$\varepsilon \to +0$ で両因子がともに有限値へ収束するための必要十分条件は $p < 1$ かつ $q < 1$ であり、その極限値は $\dfrac{1}{1 - p}\cdot\dfrac{1}{1 - q} = \dfrac{1}{(1 - p)(1 - q)}$ である（$p \ge 1$ または $q \ge 1$ のときは $+\infty$ に発散）。特に $p = q = \frac{1}{2}$ を代入すると $\frac{1}{(1/2)(1/2)} = 4$ となり 8.2 例5 と一致する。
:::
:::

## 10. 関連する知識ノード

- 前提：[リーマン積分と微積分の基本定理](node:riemann_integral)（第04回） — 1次元ダルブー和とハイネ＝カントールの定理（一様連続性）。
- 前提：[広義積分](node:improper_integral)（第05回） — $p$-積分の収束条件と広義積分の扱い。
- 前提：[偏微分と全微分](node:total_differential)（第07回） / [極値・陰関数定理・ラグランジュ未定乗数法](node:extrema_lagrange)（第09回） — 多変数関数の連続性と有界閉集合。
- この回：[重積分とフビニの定理](node:multiple_integral)
- 次の回：[変数変換とヤコビアン](node:change_of_variables)（第11回） — 2重・3重積分の変数変換公式（$|\det J|$）と本回の広義2重積分を用いて、第05回で保留にした[ガウス積分](node:gaussian_integral)（$\sqrt{\pi}$）と[ガンマ関数とベータ関数](node:gamma_beta)の関係 $B = \Gamma\Gamma/\Gamma$ を完全証明する。
- 発展：[パラメータ付き積分とディリクレ積分](node:parametric_integral)（第12回） — 積分順序の交換と積分記号下の微分でディリクレ積分 $\pi/2$ を回収する。

:::note 第10回のまとめ
[▶ 後編 9:20 から見る](video:calculus_10_3@9:20)

- **定義と面積確定**：長方形の格子分割で上限和 $U$・下限和 $L$ を定め、$U - L < \varepsilon$ が可積分条件。一般領域は外側を $0$ で延長し、境界が面積 0（ジョルダン測度 0）なら連続関数は可積分。
- **フビニの定理と順序交換**：ダルブー和の挟み撃ちから累次積分が導かれる。縦線型・横線型を図示して読み替えれば $\int_0^1\int_y^1 e^{x^2}\,dx\,dy = \frac{e-1}{2}$ や3重積分が解ける。
- **広義2重積分と反例**：$f \ge 0$ なら近似列 $K_m$ によらない（第11回ガウス積分の土台）。広義積分での順序交換には $f \ge 0$（トネリ）または $\iint |f| < \infty$（フビニ）が必須であり、$\frac{x^2-y^2}{(x^2+y^2)^2}$ では $\pi/4 \neq -\pi/4$ となる。
:::
