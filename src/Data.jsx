import knight from "./Image/ItAKnightTime.mp4";
import mod from "./Image/MODGame.mp4";
import name from "./Image/NameLessBoy.mp4";
import escape from "./Image/EscapeFromTu.mp4";
import mail from "./Image/MailMan.mp4";
import turtle from "./Image/TurtleFly.mp4";
import mid from "./Image/MidTermPro2023.mp4";
import swepp from "./Image/SweppGirl.mp4";
import maze from "./Image/Maze_spatial.mp4";

const data = [
    {
        slug: 'light-to-the-ashes',
        recommended: true,
        status: 'University Project',
        name: 'Light to the Ashes',
        img: 'https://img.itch.zone/aW1nLzE4ODQ4Nzc4LnBuZw==/347x500/KNACmK.png',
        dis: 'A 3D top-down puzzle and story game that blends in a 2D art style.',
        role: 'Programmer, VFX artist, shader programmer and story writer.',
        tags: ['Unity', '3D', 'Puzzle', 'Shaders'],
        link: 'https://github.com/ThwDog/Light-to-the-Ashes',
        youtube: 'pz4bCJTtc5w',
        itch: 'https://thwdog.itch.io/light-to-the-ashes',
    },
    {
        slug: 'donkey-kong',
        recommended: true,
        status: 'University Project',
        name: 'Donkey Kong Remake',
        img: 'https://img.itch.zone/aW1nLzE4ODYyNjIzLnBuZw==/347x500/oqwLyJ.png',
        dis: 'Built for the Game Project 1 course, with the task of giving a classic game a new look.',
        tags: ['Unity', '3D', 'Platformer'],
        link: 'https://github.com/ThwDog/DonkeyKong_Project',
        youtube: 'a8er-xcG3dI',
        itch: 'https://thwdog.itch.io/donkey-kong-remake-university-project',
    },
    {
        slug: 'its-a-knight-times',
        status: 'University Project',
        name: "It's a Knight Times",
        video: knight,
        dis: 'A 2D rogue-like game in a pixel art style.',
        role: 'Programmer. This was my first game.',
        tags: ['2D', 'Rogue-like', 'Pixel art'],
        link: 'https://github.com/ThwDog/GP_ItsAKnightTimes',
    },
    {
        slug: 'turtle-fly-system',
        status: 'University Project',
        name: 'TurtleFly System',
        video: turtle,
        dis: 'Inspired by the TaoBin (เตาบิน) vending machine and built around the Visitor and Facade programming patterns.',
        tags: ['Design patterns', 'Visitor', 'Facade'],
        link: 'https://github.com/ThwDog/TurtleFlySystem_Visitor_Facade',
    },
    {
        slug: 'maze-spatial',
        status: 'University Project',
        name: 'Maze Spatial',
        video: maze,
        dis: 'A design pattern study using the Spatial pattern: specific actions trigger as the player enters different areas.',
        tags: ['Design patterns', 'Spatial'],
        link: 'https://github.com/ThwDog/Maze_Spatial',
    },
    {
        slug: 'root-runner',
        status: 'Global Game Jam 2023',
        name: 'Root Runner',
        video: mod,
        dis: 'A 2D platform game created for Global Game Jam 2023.',
        tags: ['2D', 'Platformer', 'Game jam'],
        link: 'https://github.com/ThwDog/Root-Runner',
    },
    {
        slug: 'survive',
        status: 'University Project',
        name: 'Survive (Midterm 2023)',
        video: mid,
        dis: 'A 2D top-down shooting game.',
        tags: ['2D', 'Shooter'],
        link: 'https://github.com/ThwDog/MidTermPro2023-1_Survive',
    },
    {
        slug: 'nameless-boy',
        status: 'University Project',
        name: 'NameLess Boy',
        video: name,
        dis: 'A 2D turn-based game, developed as a team project for the NSC contest.',
        role: 'Game design document (GDD) and programming.',
        tags: ['2D', 'Turn-based'],
        link: 'https://github.com/ThwDog/NameLessBoy',
    },
    {
        slug: 'escape-from-spider',
        status: 'University Project',
        name: 'Escape from Spider',
        video: escape,
        dis: 'A 2D top-down shooting game.',
        tags: ['2D', 'Shooter'],
        link: 'https://github.com/ThwDog/EscapeFromTu',
    },
    {
        slug: 'swepp-girl',
        status: 'Global Game Jam 2024',
        name: 'Swepp Girl',
        video: swepp,
        dis: 'A team game made for Global Game Jam 2024.',
        role: 'Programmer.',
        tags: ['Game jam', 'Team project'],
        link: 'https://globalgamejam.org/games/2024/swepp-girl-8',
        linkLabel: 'Game Jam page',
    },
    {
        slug: 'mailman',
        status: 'University Project',
        name: 'Mailman',
        video: mail,
        dis: 'A 3D first-person game.',
        tags: ['3D', 'First-person'],
        link: 'https://github.com/ThwDog/Mailman',
    },
];

export { data };
