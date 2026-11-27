import { IIntroduce } from '../component/introduce/IIntroduce';

const introduce: IIntroduce.Payload = {
  disable: false,

  contents: [
    '안녕하세요. 저는 충남대학교에서 경제학과 수학을 복수전공한 후, 보험계리사 시험에 응시해 1차시험에 합격했습니다. 현재는 2차 수험 및 보험계리실무에 관해 학습하고 있습니다.',
    '보험계리 외에는 AI 툴을 활용한 개발에 관심이 있습니다. 홈페이지를 만들고 복잡한 보험상품 구조를 쉽게 파악하고 보험료가 어떻게 쓰이는지 알 수 있는 프로그램을 제작하고 있습니다. 미진한 실력이지만 현재 제작하고 있는 홈페이지에 더 많은 내용을 채울 수 있도록 최선을 다하겠습니다. ',
    '보험계리사로서 전문성을 넓혀 나가면서도 어떤 부서와도 원활하게 소통할 수 있는 다방면의 역량을 키우고자 합니다. 보험계리 업무는 결국 계리 부서와 상품, 리스크관리, IT 부서 등 조직 내 긴밀한 커뮤니케이션 위에서 완성된다고 생각합니다. 적극적으로 소통하고 협력하며 상대방의 입장에서 업무를 이해하고 소통할 수 있는 보험계리사로 성장하겠습니다.',
  ],
  sign: 'Yoojun Roh',
  // sign: packageJson.author.name,
  latestUpdated: '2026-11-27',
};

export default introduce;
