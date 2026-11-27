import { ISkill } from '../component/skill/ISkill';

const programmingLanguages: ISkill.Skill = {
  category: 'Programming Languages',
  items: [
    {
      title: 'HWP',
      level: 3,
    },
    {
      title: 'Python',
      level: 2,
    },
    {
      title: 'Excel, PPT, Word',
      level: 2,
    },

    {
      title: 'LaTex',
      level: 1,
    },
  ],
};

const misc: ISkill.Skill = {
  category: 'Misc',
  items: [
    {
      title: 'Piano',
    },

    {
      title: 'Cooking',
    },
  ],
};

const skill: ISkill.Payload = {
  disable: false,
  skills: [programmingLanguages, misc],
  tooltip: '1: 기초 수준\n2: 취미 개발 수준\n3: Production 개발 가능 수준',
};

export default skill;
