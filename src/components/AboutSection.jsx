import aboutMeImage from '../assets/about-me.png';

export const AboutSection = () => {
    return (
        <section id="about" className="py-24 px-4 relative">
            {" "}
            <div className="container mx-auto max-w-5xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center" >
                    About Me
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                        <h3 className="text-2xl text-primary font-semibold">Always Learning. Always Building.</h3>
                        <p className="text-muted-foreground text-left">
                            {" "}
                            Hi, I'm Geethanjali Rambarika, a Computer Science Engineering graduate with a strong interest in software engineering, DevOps and cloud technologies.
                        </p>
                        <p className="text-muted-foreground text-left">
                            {" "}
                            Currently, I'm working as a DevOps Engineer at Imaginnovate, where I'm developing my expertise in software delivery, automation and modern development practices.
                        </p>
                        <p className="text-muted-foreground text-left"> 
                            {" "}
                            My journey started with a passion for programming, problem-solving and building web applications. Over time, that curiosity expanded into DevOps, where I enjoy understanding how applications are developed, deployed and maintained efficiently.    
                        </p>
                        <p className="text-muted-foreground text-left"> 
                            {" "}
                            Beyond my professional work, I have actively contributed to the tech community as the Co-Lead of the GeeksforGeeks Student Chapter at VIIT, organizing technical events and helping fellow students strengthen their programming skills.
                        </p>
                        <p className="text-muted-foreground text-left"> 
                            {" "}
                            I'm always eager to learn, experiment with new technologies and take on challenges that help me grow as an engineer.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
                            <a href="#contact" className="cosmic-button">
                                {" "}
                                Get In Touch
                            </a>

                            <a
                                href="/Geethanjali-Resume.pdf"
                                download
                                className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300 glow-card-hover"
                            >
                                Download CV
                            </a>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-6">
                        <div>
                            <img 
                                src={aboutMeImage} 
                                alt="About Me" 
                                className="rounded-lg transition-all duration-300 hover:shadow-[0_0_32px_8px_rgba(255,255,255,0.7)] hover:brightness-110"
                            />
                        </div>     
                    </div>
                </div>
            </div>
        </section>
    );
};
