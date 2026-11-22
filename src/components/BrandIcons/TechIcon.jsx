import {
  siCloudflare,
  siCloudinary,
  siCss,
  siExpress,
  siGit,
  siGithub,
  siGitlab,
  siGooglegemini,
  siHibernate,
  siHtml5,
  siJavascript,
  siJira,
  siJsonwebtokens,
  siMongodb,
  siMysql,
  siNodedotjs,
  siOpenjdk,
  siPostgresql,
  siPostman,
  siReact,
  siReactrouter,
  siRedux,
  siRender,
  siSocketdotio,
  siSpringboot,
  siSwagger,
  siTypescript,
  siVercel,
  siVite,
} from 'simple-icons';

const icons = {
  'JavaScript (ES6+)': siJavascript,
  JavaScript: siJavascript,
  TypeScript: siTypescript,
  Java: siOpenjdk,
  'Node.js': siNodedotjs,
  Express: siExpress,
  'Express.js (Core)': siExpress,
  React: siReact,
  'React.js': siReact,
  'Spring Boot': siSpringboot,
  Vite: siVite,
  MongoDB: siMongodb,
  'MongoDB (Mongoose)': siMongodb,
  PostgreSQL: siPostgresql,
  MySQL: siMysql,
  JWT: siJsonwebtokens,
  'Socket.IO': siSocketdotio,
  'Gemini AI': siGooglegemini,
  'React Router': siReactrouter,
  'Git (GitHub/GitLab)': siGit,
  GitHub: siGithub,
  GitLab: siGitlab,
  Postman: siPostman,
  Swagger: siSwagger,
  Jira: siJira,
  Vercel: siVercel,
  Render: siRender,
  Cloudflare: siCloudflare,
  Cloudinary: siCloudinary,
  'Redux Toolkit': siRedux,
  'HTML5/CSS3': [siHtml5, siCss],
  'JPA/Hibernate': siHibernate,
};

const fallbackPath = 'M7 7 3 12l4 5M17 7l4 5-4 5';

export default function TechIcon({ name, size = 14 }) {
  const icon = icons[name];
  const iconSet = Array.isArray(icon) ? icon : [icon];
  return (
    <span className="tech-icon-set" aria-hidden="true">
      {iconSet.map((item, index) => (
        <svg key={`${name}-${index}`} width={iconSet.length > 1 ? size * .78 : size} height={iconSet.length > 1 ? size * .78 : size} viewBox="0 0 24 24" fill="currentColor" focusable="false" className="tech-icon">
          <path d={item?.path ?? fallbackPath} />
        </svg>
      ))}
    </span>
  );
}
