import { Product } from '../types';

export const ALL_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Oxford Linen Shirt',
    price: 280,
    category: 'Men',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDx1Jjsl_xUy1I1YSXyeKjHXvP0Q84e_0dWPWLV3pUpnmc8H6LpIhR0iHXxJbhLU_MnfuvYM2XXxF0Lm5uIvfd4K2R1KBr1z0gG_G5MbBzHvYsYqhRZUISryczGgskbvj8ugmqHuJ3KnMXmk0zkat5Wv803g_9nuCy7A3Ax28qejYhESYsgK9he8iD54J_XT1KsjVp6IuPwNruLLY19XuK65gEvH_vf_AVkBSiB0KZQPMzCWmXXrRz7iYEaYWJ1YlcGzzZX9vQNH2Iy',
    colors: ['#FFFFFF', '#ab3500'],
  },
  {
    id: '2',
    name: 'Pleated Riviera Shorts',
    price: 195,
    category: 'Men',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDM0pdCEjnCW5iEUYSZgMNUOpDnfpD1Boy7T4GqFXffRjiERF1XJHnLaP9Eu9y9SOLtPZF0W3_QuZXR-8CmpIb9LkLvfAnR7_zpMZgVof_qjKuN-S9VUd-c8Dq0_CoMRq91rKrnr8UMzYjDWAgseVaMzC4V6KcWq8qp9E2QHLppjHjDNbAvoN6g2NLkI-N0kCV6ChTRYwIWpc1y3iof8OWB6B5_Wxy_3cabAgHxYRws0nzhXB2ZwwEdHue81lnz3TqymlDgrGP7MWaA',
    colors: ['#ab3500', '#5f5e5a'],
  },
  {
    id: '3',
    name: 'Iconic Heavy Tee',
    price: 110,
    category: 'Men',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCBzA8E43y2HAyQ7RDivtm155kThsE06Ice-wqBzU6HOoo0F3M7RcwNeAvJ3xuHcDKMThzd6ACabbYF3S5c5q4J3klF1lzyDKUdLdofu-6WxBHjROaCrXcrNCO_SvbZzBHv6qseKkEci4WEu92OafH1JQWzHlQzTBZj2ULCam510-izh72b6N12tvhNcTZwvtN1Wu3B-Ji24KKSQAQOiafZ0CSBAfsOrZFVm01nFXNEg9A6wMoPSdbNx26_GSX9rnrXiiwPOWX1Z_YS',
    colors: ['#006496', '#594139'],
  },
  {
    id: '4',
    name: 'Solaris Runner',
    price: 450,
    category: 'Accessories',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBKCRBZ3AFhdoTsM8Twvq-Sea1Ju2IGFRyaid4I8CUuNTeaWsOihiBRp8p9bDvlIekO4nVp4JIS2cKVInvbiik5EAWodCdUsrzNfsRuNJtIix8oJfpZKKiBGV6rmo8S35NRdBTV6wgqkZIgBCbYXAfaTpATb_mobms2ce08SZ5UA8ufMDH413ODDrxERZ2S6cPqb_ZroxLlFr2GDBoEsi-NdbRmYFk8GNk5iPVlCMNM-bC39n4d-tnVIViLmujuuU6rI9lhJGilbSZ5',
    colors: ['#ab3500'],
  },
  {
    id: '5',
    name: 'Eclipse Structural Overcoat',
    price: 2850,
    category: 'Collection',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDHeTofzkON64Eom_7tUcZXPXD_7fY_sMW8nKxACLRzsA-YrJsawlmbejiAqyuU-XsyZjjXSKFYwiVUF8UHFJR1LE5toNW9d9bVS_kNgU1e4YKfBSU_HVtqqvfawOK_BZpuLR9lpfae0O31mcEuyhxjakpvMvE012wM8tatHzYlobv6hSQClIBa23Fb65F8KWJP5QHaFfyEOP6qfTwnZe1mRFrFPhUbljKrhm44TQptncAsZjZibbq7g5Yx-icFxC-W5QHCVLHHbt-q',
    colors: ['#fcf9f8'],
  },
  {
    id: '6',
    name: 'Silk Sunset Dress',
    price: 1200,
    category: 'Women',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuClaNEtjpY1rFJz9yTiaa2NdDPl72oOnv7oe78Tfh8EBTlPesT6IMea4FjJJp92OCt6B7azg_9shusuex1srghZ_IvaERlEFR5DXng8nxPc3ELDH8vd7WRK9-SYgFyAeALrzJbsk3MzFLEEIsaha2b5C_1T8uZ9n99NmQt0LbI--V7b2EFochKtf594801GBiPNc8UyftFP730YYF4nUZEpH5wcD3C3G4VZZZ57A-8pNfJuxAMuzD5Ji_hnyV3LYfh1G42Nj9hQIWp8',
    colors: ['#ff6b35', '#ffffff'],
  }
];

export const MOCK_CATEGORIES = [
  {
    title: 'Oversized T-Shirts',
    label: 'New Season',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCTwTP8aI62TbIfMBCT4PB4vz8vNH9tSHtyTKKVg9fYMMJf1DK2Un4uKz43bB65CxPkpSS6p2HiuYpWJrLiYzaYvAO9l8pbaHWbnScWLAmfGSOW70X80nBgQqoSGqYF5VS4tACmBSFR2YRBKuXmcBBp1gG46w24Zj13NIhr8VLp5yI15o5IfcM8QkbOfGq6oweynktGJo8Aj5WZoVBVbJb3OJNv97nh8Q2ZLtQyh0YE0WxUoBctGuUwTiuDfnTmqUVZLqzk5PMcQtaw',
  },
  {
    title: 'Sneakers',
    label: 'Essential',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA5E8h9WSUkyrTXvL41NXr-z1_QBUHOM_g03hTDp0mi55ZvhFwmekLrAuLetpH52EnGdpfiISj5Ow7QRFju9z3vbIAKKDdRZYllC00KbQoe4VEwwegAa17z9jHI6K3SL8uEm5U0DmcxpfCIepTZ24V1cp8ZOhFNKoXBeMtkr_613kLdkCBBLmOhTB5vjBoYVmPHa39CGNHMtEAAdhV-rP_XyovcAQ_ov5l1lBPfqamoOaTUtfvY4UmEDINbE_up2fL8ZnqlS9HORuCR',
  },
  {
    title: 'Accessories',
    label: 'Curated',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCOG6bKHnOIh3304NSOh3hBN_jmznmPNAuzS4Iz3r9OZGXi50eq-jsusvma6T7DL0kz_eg2hV7R-fipBAaGqLv_IDwLT3DOYTs_oaL0plukYrQ-b0NpIYgtdMrcCFkCzfoSsfSpYf6GujqIIrz_xB4tSH29bqADldj1-uxPae3c55mpkxpbbk85QtxeO5ardpZMx9s0_0OJyCjIz-G-jRe3mJ16paA6FwpHaq1v4v1trgomFUN1FzAGHOtU0e3nEaBf6vPAH-7sofcJ',
  }
];
