import { IProject } from '../component/project/IProject';

const project: IProject.Payload = {
  disable: false,
  list: [
    {
      title: '머튼-점프 확산 모형의 수리적 분석과 LSTM을 활용한 기초자산예측 및 옵션가치평가',
      startedAt: '2025-01',
      endedAt: '2025-06',
      where: '충남대학교 경제학과 학부 졸업논문',
      descriptions: [
        {
          content:
            '옵션가격의 기초자산이 GBM을 따를 경우 이토의 보조정리를 통해 유러피안옵션의 미분형을 구하고, 델타 헤지를 통해 BSM 방정식을 도출하였음 ',
        },
        {
          content: '파인만-카츠 정리를 통해 BSM 방정식의 해석해를 구할 수 있음',
        },
        {
          content:
            '머튼의 점프-확산 모형은 BSM에 푸아송 확률 과정을 따르는 점프 항을 추가로 고려하며, 해석해를 구하는 방법은 BSM 도출 과정과 유사함.',
        },
      ],
    },
  ],
};

export default project;
