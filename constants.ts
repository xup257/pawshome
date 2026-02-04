import { Pet } from './types';

export const IMAGES = {
  userAvatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDve677kfHY2nVTPH70QoL0NGkfCAba8Z2zxzHss3Inz0vak53FmurPAxIkZfIxGs9YIDvFw2EqUPr0NVcRDpZIPsCn4Oz69fiJlQtLALz9yf8yjOac3QYn6-bsvoawxQ4IR-Ho4AD5RULDFfIcIvTAUhEUaWCiJn3iPnrlumXVTiWSNe9RTe5w_bc0oSf79b20n4eq2Ibs_62FVaCRy9Kfxsr9lSv5APsRognoOUv-D9oi1bX47QO8ifBWADKbDDrcY3GQNQodvog",
  welcomeHero: "https://lh3.googleusercontent.com/aida-public/AB6AXuB_kaH-GG6L9HHOXJwl9eqf2Gs4FdOmK0OO0tWNxOMb8m1-nEFDgV1PJLBl6qXjoFiIxPl2GkLojmgvAFn3c8oPS0GUjDS2ac_f7UpaObf6fIFn1LdG4M_x7UoojmilLVUNf2Blsb41QU-YO8IFwQuq-8gRH_bVDsmWZ_FjjBD9-ZjTiLvsAto8ioWEbUXqRtBEwkknFPb7SP-w8FMo6nT7-O5EOWbnq9ubDlz-0S2kreyz10rntg70DT8m_-vgfWGK0advBlcXBPs",
  profileBg: "https://lh3.googleusercontent.com/aida-public/AB6AXuC5nnHUlzoBUI10-x5AxA0KsEkNMG3QzTn9XB4oNm0cNkQ126Vw46nK7yuNsW0DMVJxGLhQR9v81OUwGbGneJz5YlFnfWMIbHaGBNEi_QPcyAxM4YlPl8dZVM9pGfzZK-BJ3A_l_hVgzN_8m1ogfnUcE05OQdVOKDLqRRKDIX_QOXD1HGgA8V0y5wppyR4_tYzcCegCzmc_uI-bCSNqgGRf33I0GKNAZUY_agIgWxILHUOBfSQEBjuNwwJwg4LVQPYSVIfRzlV3omg",
  ownerAvatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuDUwfBAvQ7-iwuqCZ4JbXDxlmEc4HlZ9Vkal01tEupop6JW8UHCR47DPBnCL8zgVeBpQw_PyKdk-IziIXXm8781-ZL6jHwts5ZYojWBwGk_z5xTbG6L_CfYOWVh5mnXzStX_xbsWrpnu3w7vqUcnzvLLMt9jCt5ba1ExjZkJ-BpiQjUE87bJ3oh3vcYDm1gVkDm1zQQ4-u1fnM8ipESdDUVY5jXUHYKCX0aD_G0QHZKQ3z0uaM1YmvSWMx1js5AlxazqebIbRmPTII",
};

export const PETS: Pet[] = [
  {
    id: '1',
    name: '巴迪',
    breed: '金毛寻回犬',
    gender: 'male',
    age: '2岁',
    distance: '1.2km',
    price: '¥250',
    weight: '14kg',
    location: '圣地亚哥, CA (2.5km)',
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAGG7BSlzdzWMl4rlORyVcamXnS_i7j7iYujiLY_aeJREyN77H9seXjHESPB2XdHhARn_wrsNZoFv2N43JITOHxsXi48zxSg0UZqUcknAPSKb27nMhc9Xo7xyoGKOMryuWHcCsUSn9wBf9sSUYfZU41aeBswR5JmKOjdG3_MzC7FHIu1_7OEzZRBzpS8Nd6qabHiNNbLZqowH_hwBilvgkZvx5GcwNMHp1X3rmh0UOhQpZt7CSiCMTaSXS9d6Di7Zz-3Pqbjzz2Tic",
    tags: ['已接种疫苗', '已绝育', '对孩子友好', '活泼好动'],
    description: "巴迪是一只非常可爱的金毛寻回犬，最喜欢玩捡球游戏和被揉肚子。他曾在一个缺乏运动的环境中被救助，但现在他已经恢复了满满的活力！\n\n他已接受过室内训练，听得懂“坐下”、“停留”等基本指令，与其他狗狗也能和睦相处。对于热爱户外活动的家庭来说，他是完美的伙伴。",
    owner: {
      name: "莎拉·詹金斯",
      shelter: "爪爪庇护所",
      image: IMAGES.ownerAvatar
    },
    gallery: [
       "https://lh3.googleusercontent.com/aida-public/AB6AXuD7nRDR7vriufanVcjup0nkjiwjIVcC52wS1sUIV8orzHCZrWoC_qRMzUvzJHP05cARMChglAlAhpFRrNlboVVukRnkASTosbikKwx-oNQ0X6cN2u_2_P0gWMqUQTUbQ4deRay6NYLrGWPlrDT8HlNFWuvk6JdYfCgMGL9uJia9QU1WHrIBCHJHctDuS47J0ZvcrAGEHdtzkKmW5Or-bhBzxkuY4YQlIGtd5-o2U3vXsKO2xh5PNw013pXJ0geJ0iZcWD7yRsBnszg",
       "https://lh3.googleusercontent.com/aida-public/AB6AXuDYxY8fEZq-fmMSxn9nGIV6DW2xp_iKDa4oJV762aGzhGKjhq5wR9MzqrfUVFdIMuFSJx0gvm8n7s3KgD6q5DMAPm8UY49a01VBz8oUsMapSiIkDEwan_rLMDKdR-y7g4E4L3QoK6ub1jpxgJZZUO6Qy66175sMx1spvBDz0VmqDQ5O8QqkmKci_f6h-AeJ7rSjaN6WsgF-5ajyQBYOPWjGyzaBkpG1QnkDdmKUy9IWhlfsMITQfIbG_mrZb-4IE_ddivpPKJhP0B8",
       "https://lh3.googleusercontent.com/aida-public/AB6AXuA6p-e_XWqA4_z3MtGEkec6nKzBYhjXZD4qSPtGYqCLmQ7yV_FYO54co8osK8xrEjlDRtjjRo8TH2SZnEFdAKsQ8zGKKjlZbWZhrZWLx5rsxKKr1Y9Fs9cVgP4PfW3eaZKhoJwOGvIIDi_f5eu7aqMC2lLKPEg0QdfI7bXPpPhtQAw_gknWBlM9Pavklr87-672fXsKKvx9n1p4uEt9WiIBdG5v299L4i3uxPiGmzQK9NDDeEn7aTN6bStwmSYeIEseZFaLj7QKPWc",
       "https://lh3.googleusercontent.com/aida-public/AB6AXuA9f7nJ43LeFdK3gZUhu8gXtWnHQ1HdX0cgEwS6R9uhfZChD5ZJgCFKBM57DvcD1VI-2VIlivsPRYyj0ZTu7S2bIXp7797UXasefuakq2ORJSyuy5ft3ICkiSY1sB_0gQVB2dupH8LPFuJvcam43aUPAhkYG9aS18KWpQR3zArtic-4TdSIIzxsasj_oEu4HxQ4shS_BiIyUOkFcXHJL-vkUDW_qsDPMXVr4S9J98t5oJeTKO-5NioC5UGfROk96xnagBEh_QtWwvA"
    ]
  },
  {
    id: '2',
    name: '露娜',
    breed: '暹罗猫',
    gender: 'female',
    age: '8个月',
    distance: '5km',
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBgKg76VKhD6NjxsBLpbsiVYgFVH6cyiob7wECVRDEzR49DF5Y6UcBEw8pyp_DnvQbiIeTeg1ND38vrsxtYkUmGauP_BV0gCjIEql5rRNDMbjpwdwzoPeVc0h9Et3T8TKbfoAI2m8LML4lZ3gqR0moDmtE2G-hdCX-8VAksdvUIawVMVu-VxckIwzlFOnCWPykTm0ppnJSHRJQPT2G0e6WX6mOoJPkochpFaEbgKwzRpEG0JvuwmdgP08G-m-_mxyBu4xlfM-yYgQU"
  },
  {
    id: '3',
    name: '桑帕',
    breed: '荷兰垂耳兔',
    gender: 'male',
    age: '1岁',
    distance: '2.3km',
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB5j0GP21x2Y55jSwHJF9epZTvw6HOt6sL7WbEGl6C5lLH5nH94_RXjMeSC-PuRgeVCwblYZxu7Xc5a8h8mG1RYk-o8ROXEJotc5ROtoFbUwQKgWPFrGDBDpuh8iou9hCD9KF7Ew3RWs9YSObQ6nDLJlE0IpB3eHKF6iu3GqlfRVDue8pjUHqIvcgXTDKgvShujxzXdKemEjJED4aucYVvd7BBc1-ghAA5fVN_myrZHEDU4_1jwfpfOD4MaPaxgO5EZ122kCGF7lhk"
  },
  {
    id: '4',
    name: '可可',
    breed: '贵宾犬',
    gender: 'female',
    age: '3岁',
    distance: '0.8km',
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuChjXHOCTQZw-s-6SqfX35R6rfMREp4afo-p0mA0qGyVxBg-ih0tlObg1LOC-u_8G4yGy_szT1BvPlkjgxQ9_49hVH3geD9FuRCr6TzI2nt8jAFCL2XmTkqtMaTuJzNKFx_a6bp9nx0cLoZUhKh1GIjKe2388WCH2_SLGqWG-ix0I_2kTDO2LsTWvTj5LaFv-FzQXQu2LGCE6pCiVe2OkuYwEVxC5jITQ2IUOdd53ACTlB5tAs_7rCAll0t0ydJCY_MgTShcKoKdic"
  }
];
