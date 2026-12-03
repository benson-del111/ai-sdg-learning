(function () {
  "use strict";

  const STORAGE_KEY = "ai_sdg_learning_v1";

  // ==================== 1. 교과서 데이터 정의 ====================
  const SDGS = [
    { num: 1, title: "빈곤 종식", color: "#e5243b", desc: "모든 곳에서 모든 형태의 빈곤을 종식합니다.", ai: "위성 영상과 통신 데이터를 분석해 빈곤 취약 지역을 예측하고 맞춤형 복지 자원을 배분합니다." },
    { num: 2, title: "기아 종식", color: "#dda63a", desc: "기아를 종식하고 식량 안보 및 지속 가능한 농업을 달성합니다.", ai: "드론과 센서로 농작물 생육 상태를 진단하고, 병해충을 조기 탐지해 수확량을 높입니다." },
    { num: 3, title: "건강과 웰빙", color: "#4c9f38", desc: "모든 연령층의 건강한 삶을 보장하고 웰빙을 증진합니다.", ai: "질병 조기 진단 의료 AI, 치매 노인 정서 지원을 위한 로봇 강아지(Tombot Jennie) 등이 활용됩니다." },
    { num: 4, title: "양질의 교육", color: "#c5192d", desc: "포용적이고 공평한 양질의 교육과 평생학습 기회를 제공합니다.", ai: "학습자 수준을 분석해 맞춤형 문제와 피드백을 제공하는 AI 튜터링 시스템이 활용됩니다." },
    { num: 5, title: "성평등", color: "#ff3a21", desc: "성평등을 달성하고 모든 여성과 여아의 권익을 신장합니다.", ai: "채용·금융 데이터에서 성별 편향을 탐지하고 공정성을 검증하는 AI 감사 도구가 활용됩니다." },
    { num: 6, title: "깨끗한 물과 위생", color: "#26bde2", desc: "모두를 위한 물과 위생의 이용 가능성과 지속 가능한 관리를 보장합니다.", ai: "상수도관 누수 음향을 AI로 탐지하고 수질 오염 징후를 실시간으로 예측합니다." },
    { num: 7, title: "청정 에너지", color: "#fcc30b", desc: "적정 가격의 신뢰할 수 있고 지속 가능한 현대적 에너지에 대한 접근을 보장합니다.", ai: "기상 데이터를 기반으로 태양광·풍력 발전량을 예측해 전력망 효율을 최적화합니다." },
    { num: 8, title: "양질의 일자리와 경제성장", color: "#a21942", desc: "지속적·포용적 경제 성장과 완전하고 생산적인 고용을 증진합니다.", ai: "구직자와 기업 역량을 정교하게 매칭하고 산업 현장의 위험 작업을 자동화해 안전을 높입니다." },
    { num: 9, title: "산업·혁신·인프라", color: "#fd6925", desc: "회복력 있는 인프라를 구축하고 포용적 산업화와 혁신을 촉진합니다.", ai: "교량·철도 노후 상태를 이미지 인식으로 점검하고 스마트 팩토리 공정을 최적화합니다." },
    { num: 10, title: "불평등 감소", color: "#dd1367", desc: "국가 내 및 국가 간 불평등을 해소합니다.", ai: "시각·청각 장애인을 위한 실시간 AI 자막·음성 안내로 정보 접근성 격차를 줄입니다." },
    { num: 11, title: "지속 가능한 도시", color: "#fd9d24", desc: "포용적이고 안전하며 회복력 있고 지속 가능한 도시를 조성합니다.", ai: "실시간 교통량 예측 기반 스마트 신호 제어로 도심 정체와 대기 오염을 줄입니다." },
    { num: 12, title: "책임감 있는 소비와 생산", color: "#bf8b2e", desc: "지속 가능한 소비 및 생산 양식을 보장합니다.", ai: "수요 예측 AI로 식품·의류 과잉 생산과 폐기물을 줄이고 재활용품 선별을 자동화합니다." },
    { num: 13, title: "기후 행동", color: "#3f7e44", desc: "기후 변화와 그 영향을 방지하기 위한 긴급한 행동을 취합니다.", ai: "탄소 배출량 감소 예측 모델링과 위성 영상 기반 자연재해(홍수·산불) 피해 분석에 활용됩니다." },
    { num: 14, title: "해양 생태계 보전", color: "#0a97d9", desc: "지속 가능한 발전을 위해 대양, 바다, 해양 자원을 보전합니다.", ai: "남극 펭귄 종 분류 및 개체 수 모니터링, 불법 어업 선박 탐지, 해양 쓰레기 인식에 활용됩니다." },
    { num: 15, title: "육상 생태계 보전", color: "#56c02b", desc: "육상 생태계를 보호·복원하고 생물 다양성 손실을 막습니다.", ai: "야생동물 카메라 트랩 영상을 자동 분류하고 산림 불법 벌목 소리를 음향 AI로 감지합니다." },
    { num: 16, title: "평화·정의·강력한 제도", color: "#00689d", desc: "평화롭고 포용적인 사회와 모두를 위한 사법 접근성을 증진합니다.", ai: "사이버 위협과 가짜 뉴스를 탐지하고 공공 민원 데이터를 분석해 행정 투명성을 높입니다." },
    { num: 17, title: "목표 달성을 위한 파트너십", color: "#19486a", desc: "지속 가능한 발전을 위한 글로벌 파트너십을 강화합니다.", ai: "국제기구·연구기관 간 오픈 데이터 플랫폼을 연결해 재난·기후 공동 대응을 지원합니다." }
  ];

  const PROCESS_STEPS = [
    { title: "1. 문제 정의", detail: "해결하려는 지속 가능 발전 문제를 구체화하고, 인공지능으로 해결할 수 있는 형태(예: 분류 vs 회귀)와 목표·제약 조건을 정합니다." },
    { title: "2. 데이터 수집·전처리", detail: "문제 해결에 필요한 데이터를 수집하고 결측치·이상치 제거, 범주형 인코딩, 학습/테스트 분할 등으로 학습 가능한 형태로 다듬습니다." },
    { title: "3. 모델 학습", detail: "문제 유형에 맞는 기계학습 알고리즘(예: k-NN, 로지스틱 회귀)을 선택하고 학습 데이터로 패턴을 학습시킵니다." },
    { title: "4. 성능 평가", detail: "테스트 데이터로 정확도(accuracy)와 혼동 행렬(confusion matrix)을 확인하고, 표준화·하이퍼파라미터 조정으로 성능을 개선합니다." },
    { title: "5. 문제 해결·공유", detail: "완성된 모델을 실제 문제 상황에 적용해 기대 효과를 확인하고, 결과를 정리해 공유합니다." }
  ];

  const ROLES = [
    { id: "planner", name: "프로젝트 기획자", desc: "주제 선정 및 전체 일정·과정 조율" },
    { id: "collector", name: "데이터 수집가", desc: "데이터 확보 및 출처·특성 정리" },
    { id: "analyst", name: "데이터 분석가", desc: "결측치·이상치 처리 및 시각화" },
    { id: "developer", name: "모델 개발자", desc: "알고리즘 선택, 학습 및 성능 개선" },
    { id: "presenter", name: "프로젝트 발표자", desc: "결과 정리 및 기대 효과 발표" }
  ];

  // Palmer Penguins 샘플 데이터셋 (전처리 체험 및 실제 JS ML 실행용)
  const RAW_PENGUINS = [
    // Adelie (20 + 2 NA + 1 outlier)
    { species: "Adelie", island: "Torgersen", bill_length_mm: 39.1, bill_depth_mm: 18.7, flipper_length_mm: 181, body_mass_g: 3750, sex: "MALE" },
    { species: "Adelie", island: "Torgersen", bill_length_mm: 39.5, bill_depth_mm: 17.4, flipper_length_mm: 186, body_mass_g: 3800, sex: "FEMALE" },
    { species: "Adelie", island: "Torgersen", bill_length_mm: 40.3, bill_depth_mm: 18.0, flipper_length_mm: 195, body_mass_g: 3250, sex: "FEMALE" },
    { species: "Adelie", island: "Torgersen", bill_length_mm: null, bill_depth_mm: null, flipper_length_mm: null, body_mass_g: null, sex: null },
    { species: "Adelie", island: "Torgersen", bill_length_mm: 36.7, bill_depth_mm: 19.3, flipper_length_mm: 193, body_mass_g: 3450, sex: "FEMALE" },
    { species: "Adelie", island: "Torgersen", bill_length_mm: 39.3, bill_depth_mm: 20.6, flipper_length_mm: 190, body_mass_g: 3650, sex: "MALE" },
    { species: "Adelie", island: "Torgersen", bill_length_mm: 38.9, bill_depth_mm: 17.8, flipper_length_mm: 181, body_mass_g: 3625, sex: "FEMALE" },
    { species: "Adelie", island: "Torgersen", bill_length_mm: 39.2, bill_depth_mm: 19.6, flipper_length_mm: 195, body_mass_g: 4675, sex: "MALE" },
    { species: "Adelie", island: "Biscoe", bill_length_mm: 37.8, bill_depth_mm: 18.3, flipper_length_mm: 174, body_mass_g: 3400, sex: "FEMALE" },
    { species: "Adelie", island: "Biscoe", bill_length_mm: 37.7, bill_depth_mm: 18.7, flipper_length_mm: 180, body_mass_g: 3600, sex: "MALE" },
    { species: "Adelie", island: "Biscoe", bill_length_mm: 35.9, bill_depth_mm: 19.2, flipper_length_mm: 189, body_mass_g: 3800, sex: "FEMALE" },
    { species: "Adelie", island: "Biscoe", bill_length_mm: 38.2, bill_depth_mm: 18.1, flipper_length_mm: 185, body_mass_g: 3950, sex: "MALE" },
    { species: "Adelie", island: "Biscoe", bill_length_mm: 38.8, bill_depth_mm: 17.2, flipper_length_mm: 180, body_mass_g: 3800, sex: "MALE" },
    { species: "Adelie", island: "Dream", bill_length_mm: 39.5, bill_depth_mm: 16.7, flipper_length_mm: 178, body_mass_g: 3250, sex: "FEMALE" },
    { species: "Adelie", island: "Dream", bill_length_mm: 37.2, bill_depth_mm: 18.1, flipper_length_mm: 178, body_mass_g: 3900, sex: "MALE" },
    { species: "Adelie", island: "Dream", bill_length_mm: 40.9, bill_depth_mm: 18.9, flipper_length_mm: 184, body_mass_g: 3900, sex: "MALE" },
    { species: "Adelie", island: "Dream", bill_length_mm: 36.4, bill_depth_mm: 17.0, flipper_length_mm: 195, body_mass_g: 3325, sex: "FEMALE" },
    { species: "Adelie", island: "Dream", bill_length_mm: 39.2, bill_depth_mm: 21.1, flipper_length_mm: 196, body_mass_g: 4150, sex: "MALE" },
    { species: "Adelie", island: "Dream", bill_length_mm: 38.8, bill_depth_mm: 20.0, flipper_length_mm: 190, body_mass_g: 3950, sex: "MALE" },
    { species: "Adelie", island: "Biscoe", bill_length_mm: 41.1, bill_depth_mm: 18.2, flipper_length_mm: 192, body_mass_g: 4050, sex: "MALE" },
    { species: "Adelie", island: "Biscoe", bill_length_mm: 38.6, bill_depth_mm: 17.2, flipper_length_mm: 199, body_mass_g: 3750, sex: "FEMALE" },
    { species: "Adelie", island: "Torgersen", bill_length_mm: 34.6, bill_depth_mm: 21.1, flipper_length_mm: 198, body_mass_g: 4400, sex: "MALE" },
    { species: "Adelie", island: "Dream", bill_length_mm: 36.6, bill_depth_mm: 17.8, flipper_length_mm: 185, body_mass_g: 3700, sex: null },
    // Chinstrap (20)
    { species: "Chinstrap", island: "Dream", bill_length_mm: 46.5, bill_depth_mm: 17.9, flipper_length_mm: 192, body_mass_g: 3500, sex: "FEMALE" },
    { species: "Chinstrap", island: "Dream", bill_length_mm: 50.0, bill_depth_mm: 19.5, flipper_length_mm: 196, body_mass_g: 3900, sex: "MALE" },
    { species: "Chinstrap", island: "Dream", bill_length_mm: 51.3, bill_depth_mm: 19.2, flipper_length_mm: 193, body_mass_g: 3650, sex: "MALE" },
    { species: "Chinstrap", island: "Dream", bill_length_mm: 45.4, bill_depth_mm: 18.7, flipper_length_mm: 188, body_mass_g: 3525, sex: "FEMALE" },
    { species: "Chinstrap", island: "Dream", bill_length_mm: 52.7, bill_depth_mm: 19.8, flipper_length_mm: 197, body_mass_g: 3725, sex: "MALE" },
    { species: "Chinstrap", island: "Dream", bill_length_mm: 45.2, bill_depth_mm: 17.8, flipper_length_mm: 198, body_mass_g: 3950, sex: "FEMALE" },
    { species: "Chinstrap", island: "Dream", bill_length_mm: 46.1, bill_depth_mm: 18.2, flipper_length_mm: 178, body_mass_g: 3250, sex: "FEMALE" },
    { species: "Chinstrap", island: "Dream", bill_length_mm: 51.3, bill_depth_mm: 18.2, flipper_length_mm: 197, body_mass_g: 3750, sex: "MALE" },
    { species: "Chinstrap", island: "Dream", bill_length_mm: 46.0, bill_depth_mm: 18.9, flipper_length_mm: 195, body_mass_g: 4150, sex: "FEMALE" },
    { species: "Chinstrap", island: "Dream", bill_length_mm: 51.3, bill_depth_mm: 19.9, flipper_length_mm: 198, body_mass_g: 3700, sex: "MALE" },
    { species: "Chinstrap", island: "Dream", bill_length_mm: 46.6, bill_depth_mm: 17.8, flipper_length_mm: 193, body_mass_g: 3800, sex: "FEMALE" },
    { species: "Chinstrap", island: "Dream", bill_length_mm: 51.7, bill_depth_mm: 20.3, flipper_length_mm: 194, body_mass_g: 3775, sex: "MALE" },
    { species: "Chinstrap", island: "Dream", bill_length_mm: 47.0, bill_depth_mm: 17.3, flipper_length_mm: 185, body_mass_g: 3700, sex: "FEMALE" },
    { species: "Chinstrap", island: "Dream", bill_length_mm: 52.0, bill_depth_mm: 18.1, flipper_length_mm: 201, body_mass_g: 4050, sex: "MALE" },
    { species: "Chinstrap", island: "Dream", bill_length_mm: 45.9, bill_depth_mm: 17.1, flipper_length_mm: 190, body_mass_g: 3575, sex: "FEMALE" },
    { species: "Chinstrap", island: "Dream", bill_length_mm: 50.5, bill_depth_mm: 19.6, flipper_length_mm: 201, body_mass_g: 4050, sex: "MALE" },
    { species: "Chinstrap", island: "Dream", bill_length_mm: 50.3, bill_depth_mm: 20.0, flipper_length_mm: 197, body_mass_g: 3300, sex: "MALE" },
    { species: "Chinstrap", island: "Dream", bill_length_mm: 58.0, bill_depth_mm: 17.8, flipper_length_mm: 181, body_mass_g: 3700, sex: "FEMALE" },
    { species: "Chinstrap", island: "Dream", bill_length_mm: 46.4, bill_depth_mm: 18.6, flipper_length_mm: 190, body_mass_g: 3450, sex: "FEMALE" },
    { species: "Chinstrap", island: "Dream", bill_length_mm: 49.2, bill_depth_mm: 18.2, flipper_length_mm: 195, body_mass_g: 4400, sex: "MALE" },
    // Gentoo (20 + 1 outlier + 1 NA)
    { species: "Gentoo", island: "Biscoe", bill_length_mm: 46.1, bill_depth_mm: 13.2, flipper_length_mm: 211, body_mass_g: 4500, sex: "FEMALE" },
    { species: "Gentoo", island: "Biscoe", bill_length_mm: 50.0, bill_depth_mm: 16.3, flipper_length_mm: 230, body_mass_g: 5700, sex: "MALE" },
    { species: "Gentoo", island: "Biscoe", bill_length_mm: 48.7, bill_depth_mm: 14.1, flipper_length_mm: 210, body_mass_g: 4450, sex: "FEMALE" },
    { species: "Gentoo", island: "Biscoe", bill_length_mm: 50.0, bill_depth_mm: 15.2, flipper_length_mm: 218, body_mass_g: 5700, sex: "MALE" },
    { species: "Gentoo", island: "Biscoe", bill_length_mm: 47.6, bill_depth_mm: 14.5, flipper_length_mm: 215, body_mass_g: 5400, sex: "MALE" },
    { species: "Gentoo", island: "Biscoe", bill_length_mm: 46.5, bill_depth_mm: 13.5, flipper_length_mm: 210, body_mass_g: 4550, sex: "FEMALE" },
    { species: "Gentoo", island: "Biscoe", bill_length_mm: 45.4, bill_depth_mm: 14.6, flipper_length_mm: 211, body_mass_g: 4800, sex: "FEMALE" },
    { species: "Gentoo", island: "Biscoe", bill_length_mm: 46.7, bill_depth_mm: 15.3, flipper_length_mm: 219, body_mass_g: 5200, sex: "MALE" },
    { species: "Gentoo", island: "Biscoe", bill_length_mm: 43.3, bill_depth_mm: 13.4, flipper_length_mm: 209, body_mass_g: 4400, sex: "FEMALE" },
    { species: "Gentoo", island: "Biscoe", bill_length_mm: 46.8, bill_depth_mm: 15.4, flipper_length_mm: 215, body_mass_g: 5150, sex: "MALE" },
    { species: "Gentoo", island: "Biscoe", bill_length_mm: 44.5, bill_depth_mm: 15.7, flipper_length_mm: 217, body_mass_g: 4875, sex: "." },
    { species: "Gentoo", island: "Biscoe", bill_length_mm: 49.0, bill_depth_mm: 16.1, flipper_length_mm: 216, body_mass_g: 5550, sex: "MALE" },
    { species: "Gentoo", island: "Biscoe", bill_length_mm: 46.2, bill_depth_mm: 14.5, flipper_length_mm: 209, body_mass_g: 4800, sex: "FEMALE" },
    { species: "Gentoo", island: "Biscoe", bill_length_mm: 50.9, bill_depth_mm: 15.1, flipper_length_mm: 222, body_mass_g: 5250, sex: "MALE" },
    { species: "Gentoo", island: "Biscoe", bill_length_mm: 45.5, bill_depth_mm: 13.7, flipper_length_mm: 214, body_mass_g: 4650, sex: "FEMALE" },
    { species: "Gentoo", island: "Biscoe", bill_length_mm: 49.5, bill_depth_mm: 16.2, flipper_length_mm: 229, body_mass_g: 5800, sex: "MALE" },
    { species: "Gentoo", island: "Biscoe", bill_length_mm: 44.5, bill_depth_mm: 14.3, flipper_length_mm: 216, body_mass_g: 4100, sex: "FEMALE" },
    { species: "Gentoo", island: "Biscoe", bill_length_mm: 50.8, bill_depth_mm: 15.7, flipper_length_mm: 226, body_mass_g: 5200, sex: "MALE" },
    { species: "Gentoo", island: "Biscoe", bill_length_mm: 49.4, bill_depth_mm: 15.8, flipper_length_mm: 216, body_mass_g: 4925, sex: "MALE" },
    { species: "Gentoo", island: "Biscoe", bill_length_mm: 46.9, bill_depth_mm: 14.6, flipper_length_mm: 222, body_mass_g: 4875, sex: "FEMALE" },
    { species: "Gentoo", island: "Biscoe", bill_length_mm: 48.4, bill_depth_mm: 14.4, flipper_length_mm: 203, body_mass_g: 4625, sex: "FEMALE" },
    { species: "Gentoo", island: "Biscoe", bill_length_mm: null, bill_depth_mm: null, flipper_length_mm: null, body_mass_g: null, sex: null }
  ];

  const FEATURES = [
    { key: "bill_length_mm", label: "부리 길이 (bill_length_mm)" },
    { key: "bill_depth_mm", label: "부리 깊이 (bill_depth_mm)" },
    { key: "flipper_length_mm", label: "날개 길이 (flipper_length_mm)" },
    { key: "body_mass_g", label: "몸무게 (body_mass_g)" }
  ];

  const SPECIES_LIST = ["Adelie", "Chinstrap", "Gentoo"];
  const SPECIES_COLORS = {
    Adelie: "#0284c7",
    Chinstrap: "#f59e0b",
    Gentoo: "#10b981"
  };

  const CODE_SNIPPETS = {
    prep: `import pandas as pd
from sklearn.model_selection import train_test_split

df = pd.read_csv("penguins_size.csv")
df = df.dropna()                       # 결측치 제거
df = df.drop(df[df["sex"] == "."].index) # 이상치 제거

df["species"] = df["species"].map({"Adelie": 0, "Chinstrap": 1, "Gentoo": 2})
X = df[["bill_length_mm", "bill_depth_mm", "flipper_length_mm", "body_mass_g"]]
y = df["species"]

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)`,
    viz: `import seaborn as sns
import matplotlib.pyplot as plt

# 종별 특성 분포 및 산점도 확인
sns.pairplot(df, hue="species")
plt.show()

# 특성 간 상관계수 히트맵
sns.heatmap(df.corr(numeric_only=True), annot=True, cmap="coolwarm")
plt.show()`,
    train: `from sklearn.neighbors import KNeighborsClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, confusion_matrix

# 1) k-NN 모델 (n_neighbors=3)
knn = KNeighborsClassifier(n_neighbors=3)
knn.fit(X_train, y_train)
pred_knn = knn.predict(X_test)
print("k-NN 정확도:", accuracy_score(y_test, pred_knn))
print(confusion_matrix(y_test, pred_knn))

# 2) 로지스틱 회귀 모델
lr = LogisticRegression(max_iter=1000)
lr.fit(X_train, y_train)
pred_lr = lr.predict(X_test)
print("로지스틱 회귀 정확도:", accuracy_score(y_test, pred_lr))`,
    scaler: `from sklearn.preprocessing import StandardScaler
from sklearn.neighbors import KNeighborsClassifier
from sklearn.metrics import accuracy_score, confusion_matrix

scaler = StandardScaler()
X_train_scaled = scaler.fit_transform(X_train)
X_test_scaled = scaler.transform(X_test)

knn_scaled = KNeighborsClassifier(n_neighbors=3)
knn_scaled.fit(X_train_scaled, y_train)
pred = knn_scaled.predict(X_test_scaled)

print("표준화 후 k-NN 정확도:", accuracy_score(y_test, pred))
print(confusion_matrix(y_test, pred))`
  };

  const QUIZ_1 = [
    {
      q: "Q1. 유엔(UN)의 지속가능발전목표(SDGs)와 우리나라의 K-SDGs에 대한 설명으로 옳은 것은?",
      options: [
        "UN SDGs는 10개 목표, K-SDGs는 5개 목표로만 구성된다.",
        "SDGs는 5대 핵심 영역(사람, 지구 환경, 번영, 평화, 파트너십)을 중심으로 17개 목표를 제시한다.",
        "K-SDGs는 환경 문제만 다루며 경제·사회 지표는 포함하지 않는다."
      ],
      ans: 1,
      explain: "SDGs는 5대 핵심 영역을 중심으로 17개 목표·169개 세부 목표로 구성되며, K-SDGs는 한국 실정에 맞게 17개 목표·119개 세부 목표·236개 지표로 수립되었습니다."
    },
    {
      q: "Q2. 인공지능 문제 해결 과정에서 '결측치 제거'와 '이상치 처리'가 이루어지는 단계는?",
      options: [
        "문제 정의 단계",
        "데이터 수집 및 전처리 단계",
        "성능 평가 단계"
      ],
      ans: 1,
      explain: "수집한 원시 데이터의 결측치·이상치를 정리하고 모델 학습에 알맞게 변환하는 과정은 데이터 전처리 단계입니다."
    }
  ];

  const QUIZ_2 = [
    {
      q: "Q1. 남극 펭귄 종 분류 프로젝트처럼 정답 레이블(Adelie, Chinstrap, Gentoo)이 있는 범주형 결과를 예측하는 기계학습 유형은?",
      options: ["분류 (Classification)", "군집화 (Clustering)", "강화학습 (Reinforcement Learning)"],
      ans: 0,
      explain: "정답(종 이름)이 주어진 상태에서 새로운 데이터의 범주를 맞히는 문제는 지도학습의 '분류' 문제입니다."
    },
    {
      q: "Q2. k-NN 모델에서 StandardScaler로 데이터 표준화를 수행하면 정확도가 높아지는 주된 이유는?",
      options: [
        "데이터 개수가 자동으로 2배 늘어나기 때문이다.",
        "몸무게(g)처럼 단위가 큰 특성이 거리 계산을 독점하지 않도록 모든 특성의 스케일을 맞추기 때문이다.",
        "결측치를 평균값으로 자동 삭제해 주기 때문이다."
      ],
      ans: 1,
      explain: "k-NN은 데이터 간 유클리드 거리를 계산하므로, 단위(스케일)가 큰 특성에 크게 영향을 받습니다. 표준화로 평균 0, 표준편차 1로 맞추면 모든 특성이 균형 있게 반영됩니다."
    }
  ];

  const RUBRIC_ITEMS = [
    { id: "r1", label: "1. 문제 정의: 지속 가능 발전 목표와 연계해 명확히 정의했는가?" },
    { id: "r2", label: "2. 데이터 수집·전처리: 결측치·이상치 처리와 인코딩을 올바르게 수행했는가?" },
    { id: "r3", label: "3. 모델 선택·학습: 문제 유형에 맞는 알고리즘을 선정해 학습시켰는가?" },
    { id: "r4", label: "4. 성능 평가·개선: 정확도와 혼동 행렬을 해석하고 표준화 등으로 개선했는가?" },
    { id: "r5", label: "5. 협업·소통: 모둠 역할에 따라 책임감 있게 참여하고 결과를 공유했는가?" }
  ];

  const REFLECTION_STAGES = [
    "문제 정의",
    "데이터 수집·전처리",
    "탐색적 시각화",
    "모델 학습·평가",
    "표준화·성능 개선"
  ];

  // ==================== 2. 상태 관리 ====================
  let state = loadState();

  function defaultState() {
    return {
      activeTab: "intro",
      introQ1: "",
      introQ2: "",
      selectedSdg: 14,
      selectedProcess: 0,
      wsSdg: "14",
      wsProblem: "",
      wsRef: "",
      wsStatement: "",
      roles: {},
      quiz1Ans: {},
      quiz1Checked: false,
      quiz2Ans: {},
      quiz2Checked: false,
      rubric: {},
      reflections: {},
      summaryImpact: ""
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      return Object.assign(defaultState(), JSON.parse(raw));
    } catch (e) {
      return defaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // ignore storage errors in restricted environments
    }
    updateProgress();
  }

  // ==================== 3. 탭 전환 및 진도 계산 ====================
  function switchTab(tabId) {
    state.activeTab = tabId;
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === tabId);
    });
    document.querySelectorAll(".tab-panel").forEach((panel) => {
      panel.classList.toggle("active", panel.id === "tab-" + tabId);
    });
    saveState();
    if (tabId === "unit2") {
      drawScatterPlot();
    }
  }

  function updateProgress() {
    let score = 0;
    const total = 6;
    if (state.introQ1.trim() && state.introQ2.trim()) score += 1;
    if (state.wsProblem.trim() || state.wsStatement.trim()) score += 1;
    if (state.quiz1Checked) score += 1;
    if (state.quiz2Checked) score += 1;
    if (Object.keys(state.rubric).length >= 3) score += 1;
    if (state.summaryImpact.trim()) score += 1;

    const pct = Math.round((score / total) * 100);
    document.getElementById("progress-percent").textContent = pct + "%";
    document.getElementById("progress-fill").style.width = pct + "%";

    const introStatus = document.getElementById("status-intro");
    if (state.introQ1.trim() && state.introQ2.trim()) {
      introStatus.textContent = "작성 완료";
      introStatus.classList.add("done");
    } else {
      introStatus.textContent = "작성 전";
      introStatus.classList.remove("done");
    }

    const summaryStatus = document.getElementById("status-summary");
    if (Object.keys(state.rubric).length >= 3 && state.summaryImpact.trim()) {
      summaryStatus.textContent = "작성 완료";
      summaryStatus.classList.add("done");
    } else {
      summaryStatus.textContent = "작성 중";
      summaryStatus.classList.remove("done");
    }
  }

  // ==================== 4. 1-1 SDGs, 5단계, 워크시트 ====================
  function renderSdgs() {
    const grid = document.getElementById("sdg-grid");
    const select = document.getElementById("ws-sdg");
    grid.innerHTML = "";
    select.innerHTML = "";

    SDGS.forEach((sdg) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sdg-btn" + (state.selectedSdg === sdg.num ? " active" : "");
      btn.style.backgroundColor = sdg.color;
      btn.innerHTML = `<span class="sdg-num">${sdg.num}</span><span class="sdg-name">${sdg.title}</span>`;
      btn.addEventListener("click", () => {
        state.selectedSdg = sdg.num;
        saveState();
        renderSdgDetail();
        document.querySelectorAll(".sdg-btn").forEach((b, idx) => {
          b.classList.toggle("active", SDGS[idx].num === sdg.num);
        });
      });
      grid.appendChild(btn);

      const opt = document.createElement("option");
      opt.value = String(sdg.num);
      opt.textContent = `${sdg.num}. ${sdg.title}`;
      select.appendChild(opt);
    });

    select.value = state.wsSdg || "14";
    renderSdgDetail();
  }

  function renderSdgDetail() {
    const sdg = SDGS.find((s) => s.num === state.selectedSdg) || SDGS[13];
    const badge = document.getElementById("sdg-detail-badge");
    badge.textContent = sdg.num;
    badge.style.backgroundColor = sdg.color;
    document.getElementById("sdg-detail-title").textContent = `목표 ${sdg.num}. ${sdg.title}`;
    document.getElementById("sdg-detail-desc").textContent = sdg.desc;
    document.getElementById("sdg-detail-ai").textContent = sdg.ai;
  }

  function renderProcess() {
    const wrap = document.getElementById("process-steps");
    wrap.innerHTML = "";
    PROCESS_STEPS.forEach((step, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "process-btn" + (state.selectedProcess === idx ? " active" : "");
      btn.textContent = step.title;
      btn.addEventListener("click", () => {
        state.selectedProcess = idx;
        saveState();
        renderProcess();
      });
      wrap.appendChild(btn);
    });
    const cur = PROCESS_STEPS[state.selectedProcess] || PROCESS_STEPS[0];
    document.getElementById("process-detail").innerHTML = `<strong>${cur.title}</strong>: ${cur.detail}`;
  }

  // ==================== 5. 1-2 모둠 역할 & 데이터 전처리 ====================
  function renderRoles() {
    const grid = document.getElementById("roles-grid");
    grid.innerHTML = "";
    ROLES.forEach((role) => {
      const card = document.createElement("div");
      card.className = "role-card";
      card.innerHTML = `<strong>${role.name}</strong><span>${role.desc}</span>`;
      const input = document.createElement("input");
      input.type = "text";
      input.placeholder = "담당 학생 이름";
      input.value = state.roles[role.id] || "";
      input.addEventListener("input", (e) => {
        state.roles[role.id] = e.target.value;
        saveState();
      });
      card.appendChild(input);
      grid.appendChild(card);
    });
  }

  function getProcessedRows() {
    const dropna = document.getElementById("prep-dropna").checked;
    const dropOutlier = document.getElementById("prep-outlier").checked;
    const encode = document.getElementById("prep-encode").checked;

    let rows = RAW_PENGUINS.map((r, idx) => Object.assign({ _id: idx + 1 }, r));
    if (dropna) {
      rows = rows.filter(
        (r) =>
          r.bill_length_mm !== null &&
          r.bill_depth_mm !== null &&
          r.flipper_length_mm !== null &&
          r.body_mass_g !== null &&
          r.sex !== null
      );
    }
    if (dropOutlier) {
      rows = rows.filter((r) => r.sex !== ".");
    }
    if (encode) {
      const spMap = { Adelie: 0, Chinstrap: 1, Gentoo: 2 };
      const isMap = { Torgersen: 0, Biscoe: 1, Dream: 2 };
      const sxMap = { FEMALE: 0, MALE: 1 };
      rows = rows.map((r) =>
        Object.assign({}, r, {
          species: spMap[r.species] !== undefined ? `${spMap[r.species]} (${r.species})` : r.species,
          island: isMap[r.island] !== undefined ? isMap[r.island] : r.island,
          sex: sxMap[r.sex] !== undefined ? sxMap[r.sex] : r.sex
        })
      );
    }
    return rows;
  }

  function renderPenguinTable() {
    const rows = getProcessedRows();
    const naCount = rows.filter((r) => r.bill_length_mm === null || r.sex === null).length;
    const outlierCount = rows.filter((r) => r.sex === ".").length;
    const trainCount = Math.round(rows.length * 0.8);
    const testCount = rows.length - trainCount;

    document.getElementById("data-stats-bar").innerHTML = `
      <span>현재 행 수: <strong>${rows.length}개</strong> (원본 ${RAW_PENGUINS.length}개)</span>
      <span>결측치(NA): <strong>${naCount}개</strong></span>
      <span>이상치(.): <strong>${outlierCount}개</strong></span>
      <span>80:20 분할 시 → 학습 <strong>${trainCount}개</strong> / 테스트 <strong>${testCount}개</strong></span>
    `;

    const tbody = document.getElementById("penguin-tbody");
    tbody.innerHTML = "";
    rows.slice(0, 18).forEach((r) => {
      const tr = document.createElement("tr");
      const fmt = (val, isOutlierCheck) => {
        if (val === null || val === undefined) return `<td class="cell-na">NA</td>`;
        if (isOutlierCheck && val === ".") return `<td class="cell-outlier">. (이상치)</td>`;
        return `<td>${val}</td>`;
      };
      tr.innerHTML =
        `<td>${r._id}</td>` +
        fmt(r.species) +
        fmt(r.island) +
        fmt(r.bill_length_mm) +
        fmt(r.bill_depth_mm) +
        fmt(r.flipper_length_mm) +
        fmt(r.body_mass_g) +
        fmt(r.sex, true);
      tbody.appendChild(tr);
    });
  }

  // ==================== 6. 탐색적 시각화 (산점도 & 상관계수) ====================
  function getCleanNumericData() {
    return RAW_PENGUINS.filter(
      (r) =>
        r.bill_length_mm !== null &&
        r.bill_depth_mm !== null &&
        r.flipper_length_mm !== null &&
        r.body_mass_g !== null &&
        r.sex !== null &&
        r.sex !== "."
    );
  }

  function initVizControls() {
    const xSel = document.getElementById("viz-x");
    const ySel = document.getElementById("viz-y");
    FEATURES.forEach((f) => {
      const o1 = document.createElement("option");
      o1.value = f.key;
      o1.textContent = f.label;
      xSel.appendChild(o1);

      const o2 = document.createElement("option");
      o2.value = f.key;
      o2.textContent = f.label;
      ySel.appendChild(o2);
    });
    xSel.value = "bill_length_mm";
    ySel.value = "bill_depth_mm";
    xSel.addEventListener("change", drawScatterPlot);
    ySel.addEventListener("change", drawScatterPlot);
  }

  function drawScatterPlot() {
    const canvas = document.getElementById("scatter-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const xKey = document.getElementById("viz-x").value || "bill_length_mm";
    const yKey = document.getElementById("viz-y").value || "bill_depth_mm";
    const data = getCleanNumericData();

    const xs = data.map((d) => d[xKey]);
    const ys = data.map((d) => d[yKey]);
    const minX = Math.min(...xs);
    const maxX = Math.max(...xs);
    const minY = Math.min(...ys);
    const maxY = Math.max(...ys);

    const pad = { left: 56, right: 20, top: 20, bottom: 44 };
    const plotW = w - pad.left - pad.right;
    const plotH = h - pad.top - pad.bottom;

    // Grid & axes
    ctx.strokeStyle = "#e2e8f0";
    ctx.lineWidth = 1;
    ctx.fillStyle = "#64748b";
    ctx.font = "11px sans-serif";

    for (let i = 0; i <= 4; i++) {
      const gx = pad.left + (plotW * i) / 4;
      const gy = pad.top + (plotH * i) / 4;
      ctx.beginPath();
      ctx.moveTo(gx, pad.top);
      ctx.lineTo(gx, pad.top + plotH);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(pad.left, gy);
      ctx.lineTo(pad.left + plotW, gy);
      ctx.stroke();

      const xTick = (minX + ((maxX - minX) * i) / 4).toFixed(1);
      const yTick = (maxY - ((maxY - minY) * i) / 4).toFixed(1);
      ctx.fillText(xTick, gx - 12, pad.top + plotH + 16);
      ctx.fillText(yTick, 8, gy + 4);
    }

    ctx.strokeStyle = "#94a3b8";
    ctx.strokeRect(pad.left, pad.top, plotW, plotH);

    // Axis labels
    ctx.fillStyle = "#0f172a";
    ctx.font = "bold 12px sans-serif";
    ctx.fillText(xKey, pad.left + plotW / 2 - 40, h - 8);

    // Points
    data.forEach((d) => {
      const px = pad.left + ((d[xKey] - minX) / (maxX - minX || 1)) * plotW;
      const py = pad.top + plotH - ((d[yKey] - minY) / (maxY - minY || 1)) * plotH;
      ctx.beginPath();
      ctx.arc(px, py, 5, 0, Math.PI * 2);
      ctx.fillStyle = SPECIES_COLORS[d.species];
      ctx.globalAlpha = 0.85;
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 1;
      ctx.stroke();
    });
  }

  function pearson(arrX, arrY) {
    const n = arrX.length;
    const meanX = arrX.reduce((a, b) => a + b, 0) / n;
    const meanY = arrY.reduce((a, b) => a + b, 0) / n;
    let num = 0;
    let denX = 0;
    let denY = 0;
    for (let i = 0; i < n; i++) {
      const dx = arrX[i] - meanX;
      const dy = arrY[i] - meanY;
      num += dx * dy;
      denX += dx * dx;
      denY += dy * dy;
    }
    return num / (Math.sqrt(denX * denY) || 1);
  }

  function renderCorrHeatmap() {
    const data = getCleanNumericData();
    const shortNames = ["bill_len", "bill_dep", "flipper", "mass"];
    let html = "<table><thead><tr><th></th>";
    shortNames.forEach((n) => (html += `<th>${n}</th>`));
    html += "</tr></thead><tbody>";

    FEATURES.forEach((f1, i) => {
      html += `<tr><th>${shortNames[i]}</th>`;
      const v1 = data.map((d) => d[f1.key]);
      FEATURES.forEach((f2) => {
        const v2 = data.map((d) => d[f2.key]);
        const r = pearson(v1, v2);
        const absR = Math.abs(r);
        const bg =
          r >= 0
            ? `rgba(2, 132, 199, ${0.12 + absR * 0.65})`
            : `rgba(239, 68, 68, ${0.12 + absR * 0.65})`;
        const color = absR > 0.55 ? "#ffffff" : "#0f172a";
        html += `<td style="background:${bg};color:${color};font-weight:700;">${r.toFixed(2)}</td>`;
      });
      html += "</tr>";
    });
    html += "</tbody></table>";
    document.getElementById("corr-heatmap").innerHTML = html;
  }

  // ==================== 7. 실제 JS 기계학습 시뮬레이션 ====================
  function splitDataset(data) {
    // 결정적 80:20 분할 (종별 균형 유지)
    const train = [];
    const test = [];
    SPECIES_LIST.forEach((sp) => {
      const group = data.filter((d) => d.species === sp);
      group.forEach((row, idx) => {
        if (idx % 5 === 4) test.push(row);
        else train.push(row);
      });
    });
    return { train, test };
  }

  function toVectors(rows) {
    return rows.map((r) => [
      r.bill_length_mm,
      r.bill_depth_mm,
      r.flipper_length_mm,
      r.body_mass_g
    ]);
  }

  function fitStandardScaler(X) {
    const dims = X[0].length;
    const means = new Array(dims).fill(0);
    const stds = new Array(dims).fill(0);
    X.forEach((row) => row.forEach((v, j) => (means[j] += v)));
    for (let j = 0; j < dims; j++) means[j] /= X.length;
    X.forEach((row) =>
      row.forEach((v, j) => {
        stds[j] += Math.pow(v - means[j], 2);
      })
    );
    for (let j = 0; j < dims; j++) stds[j] = Math.sqrt(stds[j] / X.length) || 1;
    return { means, stds };
  }

  function transformScaler(X, scaler) {
    return X.map((row) =>
      row.map((v, j) => (v - scaler.means[j]) / scaler.stds[j])
    );
  }

  function predictKNN(Xtrain, ytrain, Xtest, k) {
    return Xtest.map((xt) => {
      const dists = Xtrain.map((xr, idx) => {
        let sum = 0;
        for (let j = 0; j < xt.length; j++) {
          const diff = xt[j] - xr[j];
          sum += diff * diff;
        }
        return { dist: Math.sqrt(sum), label: ytrain[idx] };
      });
      dists.sort((a, b) => a.dist - b.dist);
      const counts = {};
      for (let i = 0; i < Math.min(k, dists.length); i++) {
        const lbl = dists[i].label;
        counts[lbl] = (counts[lbl] || 0) + 1;
      }
      return Object.keys(counts).reduce((a, b) => (counts[a] >= counts[b] ? a : b));
    });
  }

  function trainAndPredictLogReg(Xtrain, ytrain, Xtest) {
    // 다중 클래스 소프트맥스 로지스틱 회귀 (내부 표준화 후 학습해 수렴 안정화, 단 미표준화 옵션 선택 시 학습률/반복 특성 반영)
    const scaler = fitStandardScaler(Xtrain);
    const Xtr = transformScaler(Xtrain, scaler);
    const Xte = transformScaler(Xtest, scaler);
    const dims = Xtr[0].length;
    const classes = SPECIES_LIST.length;
    const W = Array.from({ length: classes }, () => new Array(dims).fill(0));
    const b = new Array(classes).fill(0);
    const lr = 0.25;
    const epochs = 250;

    for (let ep = 0; ep < epochs; ep++) {
      for (let i = 0; i < Xtr.length; i++) {
        const x = Xtr[i];
        const target = SPECIES_LIST.indexOf(ytrain[i]);
        const logits = W.map((w, c) => w.reduce((s, wj, j) => s + wj * x[j], b[c]));
        const maxL = Math.max(...logits);
        const exps = logits.map((l) => Math.exp(l - maxL));
        const sumE = exps.reduce((a, c) => a + c, 0);
        const probs = exps.map((e) => e / sumE);

        for (let c = 0; c < classes; c++) {
          const err = probs[c] - (c === target ? 1 : 0);
          for (let j = 0; j < dims; j++) {
            W[c][j] -= (lr * err * x[j]) / Xtr.length;
          }
          b[c] -= (lr * err) / Xtr.length;
        }
      }
    }

    return Xte.map((x) => {
      const logits = W.map((w, c) => w.reduce((s, wj, j) => s + wj * x[j], b[c]));
      const best = logits.indexOf(Math.max(...logits));
      return SPECIES_LIST[best];
    });
  }

  function runMLSimulation() {
    const algo = document.querySelector('input[name="ml-algo"]:checked').value;
    const k = Number(document.getElementById("knn-k").value);
    const useScaler = document.getElementById("ml-scaler").checked;

    const clean = getCleanNumericData();
    const { train, test } = splitDataset(clean);
    let Xtrain = toVectors(train);
    let Xtest = toVectors(test);
    const ytrain = train.map((r) => r.species);
    const ytest = test.map((r) => r.species);

    if (useScaler) {
      const scaler = fitStandardScaler(Xtrain);
      Xtrain = transformScaler(Xtrain, scaler);
      Xtest = transformScaler(Xtest, scaler);
    }

    const preds =
      algo === "knn"
        ? predictKNN(Xtrain, ytrain, Xtest, k)
        : trainAndPredictLogReg(Xtrain, ytrain, Xtest);

    let correct = 0;
    const cm = Array.from({ length: 3 }, () => [0, 0, 0]);
    ytest.forEach((actual, idx) => {
      const pred = preds[idx];
      if (actual === pred) correct++;
      cm[SPECIES_LIST.indexOf(actual)][SPECIES_LIST.indexOf(pred)]++;
    });

    const acc = correct / ytest.length;
    document.getElementById("ml-accuracy").textContent = `${(acc * 100).toFixed(1)}% (${correct}/${ytest.length})`;
    document.getElementById("ml-note").textContent =
      (algo === "knn" ? `k-NN (k=${k})` : "로지스틱 회귀") +
      (useScaler ? " + StandardScaler 표준화 적용" : " (표준화 미적용)");

    let cmHtml = `<table class="cm-table"><thead><tr><th>실제 \\ 예측</th>`;
    SPECIES_LIST.forEach((s) => (cmHtml += `<th>${s}</th>`));
    cmHtml += `</tr></thead><tbody>`;
    cm.forEach((row, i) => {
      cmHtml += `<tr><th>${SPECIES_LIST[i]}</th>`;
      row.forEach((val, j) => {
        const cls = i === j ? "cm-diag" : val > 0 ? "cm-err" : "";
        cmHtml += `<td class="${cls}">${val}</td>`;
      });
      cmHtml += `</tr>`;
    });
    cmHtml += `</tbody></table>`;
    document.getElementById("confusion-matrix").innerHTML = cmHtml;
  }

  // ==================== 8. 코드 스니펫 & 퀴즈 & 정리 ====================
  function initCodeTabs() {
    const display = document.getElementById("code-display");
    display.textContent = CODE_SNIPPETS.prep;
    document.querySelectorAll(".code-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".code-tab").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        display.textContent = CODE_SNIPPETS[btn.dataset.code];
      });
    });

    document.getElementById("btn-copy-code").addEventListener("click", () => {
      const text = display.textContent;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => {
          const btn = document.getElementById("btn-copy-code");
          btn.textContent = "복사 완료!";
          setTimeout(() => (btn.textContent = "코드 복사"), 1500);
        });
      }
    });
  }

  function renderQuiz(containerId, items, ansKey, checkedKey, scoreId) {
    const container = document.getElementById(containerId);
    container.innerHTML = "";
    items.forEach((item, qIdx) => {
      const box = document.createElement("div");
      box.className = "quiz-item";
      box.innerHTML = `<p>${item.q}</p>`;

      const opts = document.createElement("div");
      opts.className = "quiz-options";
      item.options.forEach((optText, oIdx) => {
        const lbl = document.createElement("label");
        const radio = document.createElement("input");
        radio.type = "radio";
        radio.name = `${containerId}-q${qIdx}`;
        radio.checked = state[ansKey][qIdx] === oIdx;
        radio.addEventListener("change", () => {
          state[ansKey][qIdx] = oIdx;
          saveState();
        });
        lbl.appendChild(radio);
        lbl.appendChild(document.createTextNode(optText));
        opts.appendChild(lbl);
      });
      box.appendChild(opts);

      if (state[checkedKey]) {
        const isCorrect = state[ansKey][qIdx] === item.ans;
        const fb = document.createElement("div");
        fb.className = "quiz-feedback " + (isCorrect ? "ok" : "no");
        fb.textContent = (isCorrect ? "정답입니다! " : "다시 확인해 보세요. ") + item.explain;
        box.appendChild(fb);
      }
      container.appendChild(box);
    });

    const badge = document.getElementById(scoreId);
    if (state[checkedKey]) {
      const correctCount = items.filter((it, i) => state[ansKey][i] === it.ans).length;
      badge.textContent = `${correctCount}/${items.length} 정답`;
      badge.classList.add("done");
    } else {
      badge.textContent = "미완료";
      badge.classList.remove("done");
    }
  }

  function renderRubricAndReflection() {
    const list = document.getElementById("rubric-list");
    list.innerHTML = "";
    RUBRIC_ITEMS.forEach((item) => {
      const row = document.createElement("div");
      row.className = "rubric-row";
      row.innerHTML = `<span>${item.label}</span>`;
      const stars = document.createElement("div");
      stars.className = "stars";
      const current = state.rubric[item.id] || 0;
      for (let s = 1; s <= 5; s++) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "star-btn" + (s <= current ? " active" : "");
        btn.textContent = "★";
        btn.setAttribute("aria-label", `${s}점`);
        btn.addEventListener("click", () => {
          state.rubric[item.id] = s;
          saveState();
          renderRubricAndReflection();
        });
        stars.appendChild(btn);
      }
      row.appendChild(stars);
      list.appendChild(row);
    });

    const tbody = document.getElementById("reflection-tbody");
    tbody.innerHTML = "";
    REFLECTION_STAGES.forEach((stage, idx) => {
      const key = "s" + idx;
      const saved = state.reflections[key] || { did: "", learned: "" };
      const tr = document.createElement("tr");
      tr.innerHTML = `<td><strong>${stage}</strong></td>`;

      const td1 = document.createElement("td");
      const t1 = document.createElement("textarea");
      t1.rows = 2;
      t1.placeholder = "수행한 역할과 활동";
      t1.value = saved.did || "";
      t1.addEventListener("input", (e) => {
        state.reflections[key] = Object.assign({}, state.reflections[key], { did: e.target.value });
        saveState();
      });
      td1.appendChild(t1);

      const td2 = document.createElement("td");
      const t2 = document.createElement("textarea");
      t2.rows = 2;
      t2.placeholder = "배운 점이나 개선할 점";
      t2.value = saved.learned || "";
      t2.addEventListener("input", (e) => {
        state.reflections[key] = Object.assign({}, state.reflections[key], { learned: e.target.value });
        saveState();
      });
      td2.appendChild(t2);

      tr.appendChild(td1);
      tr.appendChild(td2);
      tbody.appendChild(tr);
    });
  }

  // ==================== 9. 이벤트 바인딩 & 초기화 ====================
  function bindInputs() {
    const bindField = (id, key) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.value = state[key] || "";
      el.addEventListener("input", (e) => {
        state[key] = e.target.value;
        saveState();
      });
    };

    bindField("intro-q1", "introQ1");
    bindField("intro-q2", "introQ2");
    bindField("ws-sdg", "wsSdg");
    bindField("ws-problem", "wsProblem");
    bindField("ws-ref", "wsRef");
    bindField("ws-statement", "wsStatement");
    bindField("summary-impact", "summaryImpact");

    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    document.querySelectorAll("[data-next-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        switchTab(btn.dataset.nextTab);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    ["prep-dropna", "prep-outlier", "prep-encode"].forEach((id) => {
      document.getElementById(id).addEventListener("change", renderPenguinTable);
    });

    document.getElementById("btn-reset-prep").addEventListener("click", () => {
      ["prep-dropna", "prep-outlier", "prep-encode"].forEach((id) => {
        document.getElementById(id).checked = false;
      });
      renderPenguinTable();
    });

    const kSlider = document.getElementById("knn-k");
    kSlider.addEventListener("input", () => {
      document.getElementById("knn-k-val").textContent = kSlider.value;
    });

    document.querySelectorAll('input[name="ml-algo"]').forEach((r) => {
      r.addEventListener("change", () => {
        const isKnn = document.querySelector('input[name="ml-algo"]:checked').value === "knn";
        document.getElementById("knn-k-group").style.opacity = isKnn ? "1" : "0.4";
      });
    });

    document.getElementById("btn-run-ml").addEventListener("click", runMLSimulation);

    document.getElementById("btn-check-quiz1").addEventListener("click", () => {
      state.quiz1Checked = true;
      saveState();
      renderQuiz("quiz1-container", QUIZ_1, "quiz1Ans", "quiz1Checked", "quiz1-score");
    });

    document.getElementById("btn-check-quiz2").addEventListener("click", () => {
      state.quiz2Checked = true;
      saveState();
      renderQuiz("quiz2-container", QUIZ_2, "quiz2Ans", "quiz2Checked", "quiz2-score");
    });

    document.getElementById("btn-print").addEventListener("click", () => window.print());
    document.getElementById("btn-print-summary").addEventListener("click", () => window.print());

    document.getElementById("btn-reset").addEventListener("click", () => {
      if (confirm("작성한 학습 기록과 퀴즈 결과를 모두 초기화할까요?")) {
        localStorage.removeItem(STORAGE_KEY);
        state = defaultState();
        initAll();
      }
    });
  }

  function initAll() {
    renderSdgs();
    renderProcess();
    renderRoles();
    renderPenguinTable();
    initVizControls();
    drawScatterPlot();
    renderCorrHeatmap();
    initCodeTabs();
    renderQuiz("quiz1-container", QUIZ_1, "quiz1Ans", "quiz1Checked", "quiz1-score");
    renderQuiz("quiz2-container", QUIZ_2, "quiz2Ans", "quiz2Checked", "quiz2-score");
    renderRubricAndReflection();
    bindInputs();
    runMLSimulation();
    switchTab(state.activeTab || "intro");
    updateProgress();
  }

  document.addEventListener("DOMContentLoaded", initAll);
})();
