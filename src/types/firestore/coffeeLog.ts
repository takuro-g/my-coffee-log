export type IsoDateTimeString = string;

type BeanInfo = {
  name: string;
  roastery: string;
  url: string | null;
};

type MillInfo = {
  //ミルの種類
  name: string;
  //クリック数
  clickNumber: number | null;
  //挽き目
  grind: "極細挽き" | "細挽き" | "中細挽き" | "中挽き" | "中粗挽き" | "粗挽き";
};

type DripStep = {
  //ドリップ開始からの経過時間（秒）
  time: number;
  //ドリップ開始からの注水量（ml）
  waterAmount: number;
  //備考
  notes: string;
};

export type CoffeeLogDocument = {
  //コーヒー豆の情報
  beanInfo: BeanInfo;
  //コーヒー豆の重量（g）
  beanWeight: number;
  //ミルの情報
  mill: MillInfo;
  //ドリッパーの情報
  dripper: string;
  //ドリップのステップ
  dripSteps: DripStep[];
  //備考
  notes: string;
};
