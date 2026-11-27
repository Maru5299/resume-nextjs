import { faBlog, faEnvelope, faPhone } from '@fortawesome/free-solid-svg-icons';
import { faGithub } from '@fortawesome/free-brands-svg-icons';

import { faBell } from '@fortawesome/free-regular-svg-icons';
import { IProfile } from '../component/profile/IProfile';
import image from '../asset/profile.jpg';

const profile: IProfile.Payload = {
  disable: false,

  // image: 'https://resume.yowu.dev/static/image/profile_2019.png',
  image,
  name: {
    title: '노유준',
    small: '(Yoojun Roh)',
  },
  contact: [
    {
      title: 'yjroh23@gmail.com',
      link: 'mailto:yjroh23@gmail.com',
      icon: faEnvelope,
    },
    {
      title: '010 - 2953 - 2346',
      icon: faPhone,
      badge: true,
    },
    {
      link: 'https://github.com/maru5299',
      icon: faGithub,
    },
    {
      link: 'https://blog.naver.com/maru5299',
      icon: faBlog,
    },
  ],
  notice: {
    title: '본 페이지에 기재한 내용은 사실과 다름이 없으며 수시로 변동할 수 있습니다. ',
    icon: faBell,
  },
};

export default profile;
