import { IPresentation } from '../component/presentation/IPresentation';

const presentation: IPresentation.Payload = {
  disable: false,

  list: [
    {
      title: '"LSTM을 활용한 환율 예측 모델"',
      subTitle: '충남대학교 경제학과 국제금융론',
      at: '2024-12',
      descriptions: [
        {
          content: 'LSTM의 구성과 학습 원리에 관한 소개',
        },
        {
          content: 'Python의 YahooFiance 라이브러리를 활용한 환율예측모형 구현',
        },
      ],
    },
    {
      title: '"Algorithm of Data Clustering and Applications"',
      subTitle: '충남대학교 수학과 캡스톤디자인 경진대회',
      at: '2024-05',
      descriptions: [
        {
          content: 'Quadratic K Means, Spherical K Means Clustering 에 대한 발표',
        },
      ],
    },
  ],
};

export default presentation;
