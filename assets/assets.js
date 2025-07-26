import code_icon from './code-icon.png';
import edu_icon from './edu-icon.png';
import edu_icon_dark from './edu-icon-dark.png';
import project_icon from './project-icon.png';
import project_icon_dark from './project-icon-dark.png';
import vscode from './vscode.png';
import firebase from './firebase.png';
import figma from './figma.png';
import git from './git.png';
import mongodb from './mongodb.png';
import right_arrow_white from './right-arrow-white.png';

import mail_icon from './mail_icon.png';
import download_icon from './download-icon.png';
import hand_icon from './hand-icon.png';
import header_bg_color from './header-bg-color.png';

import arrow_icon from './arrow-icon.png';
import arrow_icon_dark from './arrow-icon-dark.png';
import menu_black from './menu-black.png';
import close_black from './close-black.png';
import web_icon from './web-icon.png';
import ui_icon from './ui-icon.png';
import graphics_icon from './graphics-icon.png';
import right_arrow from './right-arrow.png';
import send_icon from './send-icon.png';
import right_arrow_bold from './right-arrow-bold.png';
import right_arrow_bold_dark from './right-arrow-bold-dark.png';
import self_1 from './self-1.png';
import sm_3 from './sm-3.png';
import internship from './internship.png';


import { FaLaptopCode, FaBrain, FaPaintBrush, FaChartLine, FaDatabase } from 'react-icons/fa';

import gemini from './gemini.png';
import colab from './colab.png';

import pbi_1 from './pbi-1.jpg';
import pbi_2 from './pbi-2.jpg';
import diy from './diy.jpg';
import deep from './deep.jpg';
import insta from './insta.jpg';
import llm from './llm.jpg';
import vs from './vs.jpg';
import gai from './gai.jpg';
import iot from './iot.jpg';
import ml from './ml.png';
import radar from './radar.jpg';
import sw from './sw.jpg';
import ml2 from './ml2.jpg';

export const assets = {

    pbi_1,
    pbi_2,
    diy,
    deep,
    insta,
    llm,
    vs,
    gai,
    iot,
    ml,
    radar,
    sw,
    ml2,

    code_icon,
    edu_icon,
    edu_icon_dark,
    project_icon,
    project_icon_dark,
    vscode,
    firebase,
    figma,
    git,
    mongodb,
    right_arrow_white,
    mail_icon,
    download_icon,
    hand_icon,
    header_bg_color,
    arrow_icon,
    arrow_icon_dark,
    menu_black,
    close_black,
    web_icon,
    ui_icon,
    graphics_icon,
    right_arrow,
    send_icon,
    right_arrow_bold,
    right_arrow_bold_dark,
    self_1,
    sm_3,
    internship,
    colab,
    gemini
};

export const certifi = [
    { title: 'Angular7', path: '/certificate/gla7.pdf', icon: FaLaptopCode },
    { title: 'AngularJS', path: '/certificate/glajs.pdf', icon: FaLaptopCode },
    { title: 'ExpressJS', path: '/certificate/glejs.pdf', icon: FaLaptopCode },
    { title: 'JavaScript', path: '/certificate/gljs.pdf', icon: FaLaptopCode },
    { title: 'ReactJS', path: '/certificate/glreact.pdf', icon: FaLaptopCode },
    { title: 'Data Science', path: '/certificate/ids.pdf', icon: FaChartLine },
    { title: 'Machine Learning', path: '/certificate/iml.pdf', icon: FaBrain },
    { title: 'GenAI', path: '/certificate/lugai.pdf', icon:  FaLaptopCode },
    { title: 'Power BI', path: '/certificate/lupbi.pdf', icon: FaChartLine },
    { title: 'Computer Network', path: '/certificate/ucn.pdf', icon:  FaLaptopCode },
    { title: 'MySQL', path: '/certificate/udb.pdf', icon: FaDatabase },
    { title: 'Human Resource', path: '/certificate/uhr.pdf', icon: FaBrain },
    { title: 'UI/UX', path: '/certificate/uiux.pdf', icon: FaPaintBrush }
];

export const workData = [
    {
        title: 'Frontend project',
        description: 'Software E-commerce platform',
        bgImage: sw,
    },
    {
        title: 'Web development',
        description: 'Gemini AI Clone',
        bgImage: gai,
    },
    {
        title: 'Web Development',
        description: ' Website to showcase DIY Ideas ',
        bgImage: diy,
    },
    {
        title: 'UI/UX designing',
        description: 'Instagram Clone',
        bgImage: insta,
    },

    { title: 'Machine Learning',
        description: 'PPE-Kit Detection Model',
        bgImage: ml2,
    },

    { title: 'Machine Learning',
        description: 'Human Disease Prediction Model',
        bgImage: ml,
    },

    { title: 'Deep Learning', 
        description: 'Human Disease Prediction Model',
        bgImage: deep,
    },

    { title: 'LLM', 
        description: 'Human Disease Prediction Model',
        bgImage: llm,
    },
    
    { title: 'Power BI ',
        description: 'HR Analytics Dashboard',
        bgImage: pbi_1,
    },

    { title: 'Power BI ',
        description: 'Store Analytics Dashboard',
        bgImage: pbi_2,
    },

    { title: 'Power BI ',
        description: 'General Election 2019 Dashboard',
        bgImage: pbi_1,
    },

    { title: 'Web App',
        description: 'Video Streaming App',
        bgImage: vs,
    },
]

export const serviceData = [
    { icon: assets.web_icon, title: 'Web design', description: 'Web development is the process of building, programming...', link: '' },
    { icon: assets.ui_icon, title: 'UI/UX design', description: 'UI/UX design focuses on creating a seamless user experience...', link: '' },
    {icon: assets.graphics_icon, title: 'Machine and Deep Learning Model', description: ' Machine learning is a type of artificial intelligence that enables...', link: '' },
    {icon: assets.graphics_icon, title: 'Data Analysis', description: ' Data analysis is the process of examining data sets to draw...', link: '' },
    {icon: assets.graphics_icon, title: 'Database Development', description: 'Database development is the process of designing, implementing, and...', link: '' },
]

export const infoList = [
    { icon: assets.code_icon, iconDark: assets.code_icon_dark, title: 'Languages', description: 'HTML, CSS, JavaScript, React Js, Next Js, C, Python' },
    { icon: assets.edu_icon, iconDark: assets.edu_icon_dark, title: 'Education', description: 'B.Tech in Computer Engineering' },
    { icon: assets.project_icon, iconDark: assets.project_icon_dark, title: 'Projects', description: 'Built more than 10 projects' }
];

export const toolsData = [
    vscode, mongodb, figma, git, colab, gemini
];

