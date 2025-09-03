/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation

// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: splashAnimation,
  duration: 2000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  username: "Gaurav Lomte",
  title: "Hi all, I'm Gaurav",
  subTitle: emoji(
    "A passionate Full Stack Software Developer 🚀 having an experience of building Web and Mobile applications with JavaScript / Reactjs / Nodejs / React Native and some other cool libraries and frameworks."
  ),
  resumeLink:
    "https://drive.google.com/file/d/1Pj8P46mt6Lt-NvLu4NqId6m1hIJzDjAO/view?usp=sharing", // Set to empty to hide the button
  displayGreeting: true // Set false to hide this section, defaults to true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/gaurav-lomte23",
  linkedin: "https://www.linkedin.com/in/gaurav-lomte-ab881321a/",
  gmail: "gauravlomte23@gmail.com",
  gitlab: "https://gitlab.com/",
  facebook: "",
  medium: "",
  stackoverflow: "https://stackoverflow.com/users",
  // Instagram, Twitter and Kaggle are also supported in the links!
  // To customize icons and social links, tweak src/components/SocialMedia
  display: true
};

// Skills Section

const skillsSection = {
  title: "What I do",
  subTitle: "CRAZY FULL STACK DEVELOPER WHO WANTS TO EXPLORE EVERY TECH STACK",
  skills: [
    emoji(
      "⚡ Develop highly interactive Front end / User Interfaces for your web and mobile applications"
    ),
    emoji("⚡ Progressive Web Applications ( PWA ) in normal and SPA Stacks"),
    emoji(
      "⚡ Integration of third party services such as Firebase/ AWS / Digital Ocean"
    )
  ],

  /* Make Sure to include correct Font Awesome Classname to view your icon
https://fontawesome.com/icons?d=gallery */

  softwareSkills: [
    {
      skillName: "html-5",
      fontAwesomeClassname: "fab fa-html5"
    },
    {
      skillName: "css3",
      fontAwesomeClassname: "fab fa-css3-alt"
    },
    {
      skillName: "sass",
      fontAwesomeClassname: "fab fa-sass"
    },
    {
      skillName: "JavaScript",
      fontAwesomeClassname: "fab fa-js"
    },
    {
      skillName: "reactjs",
      fontAwesomeClassname: "fab fa-react"
    },
    {
      skillName: "nodejs",
      fontAwesomeClassname: "fab fa-node"
    },
    {
      skillName: "swift",
      fontAwesomeClassname: "fab fa-swift"
    },
    {
      skillName: "npm",
      fontAwesomeClassname: "fab fa-npm"
    },
    {
      skillName: "sql-database",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "aws",
      fontAwesomeClassname: "fab fa-aws"
    },
    {
      skillName: "firebase",
      fontAwesomeClassname: "fas fa-fire"
    },
    {
      skillName: "python",
      fontAwesomeClassname: "fab fa-python"
    },
    {
      skillName: "docker",
      fontAwesomeClassname: "fab fa-docker"
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  display: true, // Set false to hide this section, defaults to true
  schools: [
    {
      schoolName: "JSSATE University",
      logo: require("./assets/images/js.png"),
      subHeader: "B. Tech in Computer Science",
      duration: "September 2021 - April 2025",
      desc: " 8.54 cgpa ",
      descBullets: [
         " Worked on multiple real-world projects applying core Computer Science concepts.",
        "Reached the finals of Smart India Hackathon (SIH), gaining teamwork and problem-solving skills.",
        "Explored technologies beyond syllabus like AI, OpenGL, and full-stack development."
      ]
    },
    
  ]
};

// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: true, //Set it to true to show Proficiency Section
  experience: [
    {
      Stack: "Frontend/Design", //Insert stack or technology you have experience in
      progressPercentage: "90%" //Insert relative proficiency in percentage
    },
    {
      Stack: "Backend",
      progressPercentage: "70%"
    },
    {
      Stack: "Programming",
      progressPercentage: "60%"
    }
  ],
  displayCodersrank: false // Set true to display codersrank badges section need to changes your username in src/containers/skillProgress/skillProgress.js:17:62, defaults to false
};

// Work experience section

const workExperiences = {
  display: true, //Set it to true to show workExperiences Section
  experience: [
    {
      role: "Software Engineer",
      company: "CodSoft",
      companylogo: require("./assets/images/cod.jpeg"),
      date: "Oct 2022 – Nov 2022",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      desc: [
        "Storybook: Developed comprehensive Storybook component library for Corridor Platforms, including documentationon usage, and ui. Streamlined UI development and fostered cross-functional"
      ]
    },
    {
      role: "Full-Stack Developer",
      company: "Unified Mentor",
      companylogo: require("./assets/images/uni.jpeg"),
      date: "Sept 2024 – Jan 2025",
      desc: "Revamped website aesthetics through the application of advanced CSS techniques, optimizing font selections, and image placements; increasing session duration by 25% across 10,000+ visits monthly."
    },
    {
      role: "Software Engineer Intern",
      company: "Wellness Scan",
      companylogo: require("./assets/images/xu.webp"),
      date: "Jan 2025 – Present",
      desc: "Co-founded and developed a cutting-edge wellness scan startup leveraging AI-driven barcode analysis to provide personalized health insights along with IIT students as a start-up.."
    }
  ]
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "true", // Set true or false to show Contact profile using Github, defaults to true
  display: true // Set false to hide this section, defaults to true
};
// My Projects Section
const myProjects = {
  title: "My Projects",
  subtitle: "Some personal and academic projects I built with passion 🚀",
  projects: [
    {
      projectName: "Developer Folio",
      projectDesc: "My folio built with frontend and tools.",
      footerLink: [
        { name: "Visit Project", url: "" }
      ]
    },
    {
      projectName: "JS Master ",
      projectDesc: "A learning platform for mastering JavaScript concepts and projects.",
      footerLink: [
        { name: "Visit Project", url: "https://jsmastery.com/" }
      ]
    },
    {
      projectName: "Crypto Hunter",
      projectDesc: "Hunt the cryptic data without hustle.",
      footerLink: [
        { name: "Visit Project", url: "https://crypto-hunter.netlify.app/" }
      ]
    },
    {
      projectName: "Erasor Clone",
      projectDesc: "An application for teaching and working with modern tools.",
      footerLink: [
        { name: "Visit Project", url: "https://erasor-clone.vercel.app/" }
      ]
    },
    {
      projectName: "Consult business App",
      projectDesc: "Consult , scale and grow your business together .",
      footerLink: [
        { name: "Visit Project", url: "https://wonderful-kowalevski-8c905c.netlify.app/" }
      ]
    },
    {
      projectName: "Travel Anytime in group",
      projectDesc: "A group travel planning platform to organize trips and connect other groups.",
      footerLink: [
        { name: "Visit Project", url: "https://travelyaari.herokuapp.com/" }
      ]
    }
  ],
  display: true // Set false to hide this section
};


// Some big projects you have worked on

const bigProjects = {
  title: "Big Projects",
  subtitle: "SOME STARTUPS AND COMPANIES THAT I CONTRIBUTED AND WORKED AS PROJECT",
  projects: [
    {
      image: require("./assets/images/saayaHealthLogo.webp"),
      projectName: "Saayahealth",
      projectDesc: "A multi-faceted and culturally appropriate approach to wellness",
      footerLink: [
        {
          name: "Visit Website",
          url: "http://saayahealth.com/"
        }
        //  you can add extra buttons here.
      ]
    },
    {
      image: require("./assets/images/nextuLogo.webp"),
      projectName: "Nextu",
      projectDesc: "German startup exploring jobs",
      footerLink: [
        {
          name: "Visit Website",
          url: "http://nextu.se/"
        }
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: emoji("Achievements And Certifications 🏆 "),
  subtitle:
    "Achievements, Certifications, Award Letters and Some Cool Stuff that I have done !",

  achievementsCards: [
    {
      title: "Guvi Ambassador",
      subtitle:
        "First Student to be selected as Google powered Guvi as ambassador of student to represent college.",
      image: require("./assets/images/gv.png"),
      imageAlt: "Google Code-In Logo",
      footerLink: [
        {
          name: "Certification",
          url: "https://www.linkedin.com/posts/gaurav-lomte-ab881321a_guvi-campusambassador-activity-6967847028538126336-AIM5?utm_source=share&utm_medium=member_desktop&rcm=ACoAADdLK2wBu3Cys5ZAJnnmHWHPpMMzcadP3RE"
        },
        {
          name: "Award Letter",
          url: ""
        },
        {
          name: "Guvi-work Blog",
          url: "https://www.tosscall.com/soloblog/1249/guvi_internship?utm_source=chatgpt.com"
        }
      ]
    },
    {
      title: "Hacktoberfest 2 times Winner",
      subtitle:
        "Contributed in top tech companies to win the HActober challange two times in two years.",
      image: require("./assets/images/hk.jpeg"),
      imageAlt: "Google Assistant Action Logo",
      footerLink: [
        {
          name: "Post of completion",
          url: "https://www.linkedin.com/posts/gaurav-lomte-ab881321a_won-hacktoberfest2022-opensource-activity-6990869280883937280-F4C3?utm_source=share&utm_medium=member_desktop&rcm=ACoAADdLK2wBu3Cys5ZAJnnmHWHPpMMzcadP3RE"
        }
      ]
    },

    {
      title: "Onlook AI",
      subtitle: "Successfull Contributer in onlook Ai as an AI engineer and still in process",
      image: require("./assets/images/on.jpeg"),
      imageAlt: "PWA Logo",
      footerLink: [
        {name: "Certification", url: ""},
        {
          name: "Onlook AI",
          url: "https://github.com/onlook-dev/onlook?tab=readme-ov-file"
        }
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Blogs Section

const blogSection = {
  title: "Blogs",
  subtitle:
    "With Love for Developing cool stuff, I love to write and teach others what I have learnt.",
  displayMediumBlogs: "false", // Set true to display fetched medium blogs instead of hardcoded ones
  blogs: [
    {
      url: "https://medium.com/p/656c925133f9/edit",
      title: "Google tips and tricks",
      description:
        "Win a Google Assistant Tshirt and $200 in Google Cloud Credits"
    },
    {
      url: "https://medium.com/@gauravlomte23/why-react-is-the-best-205386a2c084",
      title: "Why REACT is The Best?",
      description:
        "React is a JavaScript library for building User Interface. It is maintained by Facebook and a community of individual developers and companies."
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Talks Sections

const talkSection = {
  title: "TALKS",
  subtitle: emoji(
    "I LOVE TO SHARE MY LIMITED KNOWLEDGE AND GET A SPEAKER BADGE 😅"
  ),

  talks: [
    {
      title: "Build Actions For Google Assistant",
      subtitle: "Codelab at GDG IIIT Bangalore 2022",
      slides_url: "https://docs.google.com/document/d/1FiZkj2rPIzJYc9XqK3loUmyRYhCD5MIHM0QPXLTT9ww/edit?usp=sharing",
      event_url: "https://gdg.community.dev/gdg-on-campus-bangalore-institute-of-technology-bengaluru-india/"
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Podcast Section

const podcastSection = {
  title: emoji("YouTube 🎥"),
  subtitle: "I LOVE TO SHARE TECH CONTENT AND IDEAS ON MY CHANNEL",

  // Embedded YouTube video link
  podcast: [
    "https://www.youtube.com/embed/lHEz0rMhiiI"
  ],
  display: true // Set false to hide this section
};


// Resume Section
const resumeSection = {
  title: "Resume",
  subtitle: "Feel free to download my resume",

  // Please Provide with Your Podcast embeded Link
  display: true // Set false to hide this section, defaults to true
};

const contactInfo = {
  title: emoji("Contact Me ☎️"),
  subtitle:
    "Discuss a project or just want to say hi? My Inbox is open for all.",
  number: "+92-0000000000",
  email_address: "gauravlomte23@gmail.com"
};

// Twitter Section

const twitterDetails = {
  userName: "twitter", //Replace "twitter" with your twitter username without @
  display: false // Set true to display this section, defaults to false
};

const isHireable = true; // Set false if you are not looking for a job. Also isHireable will be display as Open for opportunities: Yes/No in the GitHub footer

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  myProjects,
  resumeSection
};
