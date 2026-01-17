import code_icon from './code-icon.png';
import code_icon_dark from './code-icon-dark.png';
import edu_icon from './edu-icon.png';
import edu_icon_dark from './edu-icon-dark.png';
import project_icon from './project-icon.png';
import project_icon_dark from './project-icon-dark.png';
import vscode from './vscode.png';
import firebase from './firebase.png';
import git from './git.png';
import mongodb from './mongodb.png';
import right_arrow_white from './right-arrow-white.png';
import hand_icon from './hand-icon.png';
import moon_icon from './moon_icon.png';
import arrow_icon from './arrow-icon.png';
import menu_black from './menu-black.png';
import close_black from './close-black.png';
import web_icon from './web-icon.png';
import mobile_icon from './mobile-icon.png';
import ui_icon from './ui-icon.png';
import graphics_icon from './graphics-icon.png';
import my_profile from './my-profile.jpg';

export const assets = {
    code_icon,
    code_icon_dark,
    edu_icon,
    edu_icon_dark,
    project_icon,
    project_icon_dark,
    vscode,
    firebase,
    git,
    mongodb,
    right_arrow_white,
    hand_icon,
    moon_icon,
    arrow_icon,
    menu_black,
    close_black,
    web_icon,
    mobile_icon,
    ui_icon,
    graphics_icon,
    my_profile
};

export const frontendWorkData = [
    {
        title: 'Frontend Service',
        description: '',
        bgImage: 'https://images.unsplash.com/photo-1517433456452-f9633a875f6f?auto=format&fit=crop&w=1400&q=80',
        technologies: ['HTML5', 'CSS3', 'JavaScript (ESNext)', 'React 19', 'Next.js 15', 'Node.js (SSR)'],
    },
]

export const backendWorkData = [
    {
        title: 'Backend Service',
        description: '',
        bgImage: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1400&q=80',
        technologies: ['Python 3.12', 'Java 21 LTS', 'Django 5', 'SQL (ANSI)', 'PostgreSQL 16', 'MySQL 8.4'],
    },
]

export const serviceData = [
    { icon: assets.web_icon, title: 'Web Development', description: 'Web development is the process of building, programming...', link: '' },
    { icon: assets.mobile_icon, title: 'Mobile app', description: 'Mobile app development involves creating software for mobile devices...', link: '' },
    { icon: assets.ui_icon, title: 'Desktop app', description: 'Desktop app focuses on creating a seamless desktop applications...', link: '' },
    { icon: assets.graphics_icon, title: 'UI/UX Web Design', description: 'Creative design solutions to enhance visual communication...', link: '' },
]

export const infoList = [
    { icon: assets.code_icon, iconDark: assets.code_icon_dark, title: 'Languages', description: 'HTML, CSS, JavaScript, Node Js, React Js, Next Js, Python, Java, React Native...' },
    { icon: assets.edu_icon, iconDark: assets.edu_icon_dark, title: 'Education', description: 'IT Academy - Computer Software Engineering' },
    { icon: assets.project_icon, iconDark: assets.project_icon_dark, title: 'Projects', description: 'I created a lot of project about Software Development' }
];

export const toolsData = [
    assets.vscode, assets.firebase, assets.mongodb, assets.git
];