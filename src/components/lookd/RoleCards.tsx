import { FaChartBar, FaCode, FaMobileAlt } from 'react-icons/fa';
import { SideIn } from './SideIn';
import styles from './LookD.module.css';

const ROLES = [
  { icon: FaCode, title: 'Web developer', line: 'Sites and web apps with an admin page.', label: 'What I enjoy building', enjoy: 'Portfolios, dashboards, internal tools', tools: 'Next.js, React, TypeScript, PostgreSQL' },
  { icon: FaMobileAlt, title: 'Mobile developer', line: 'Phone apps from idea to prototype.', label: 'What I enjoy building', enjoy: 'Trackers, utilities', tools: 'Flutter, Dart, React Native' },
  { icon: FaChartBar, title: 'Data analyst', line: 'I find out what the numbers say.', label: 'Experience I draw from', enjoy: 'GISTDA internship', tools: 'SQL, Python, Power BI' },
];

export function RoleCards() {
  return (
    <section id="what-i-do" className={styles.block}>
      <h2 className={styles.title}>What I do</h2>
      <div className={styles.roles}>
        {ROLES.map(({ icon: Icon, title, line, label, enjoy, tools }, i) => (
          <SideIn key={title} from={i % 2 ? 'right' : 'left'}>
            <div className={styles.role}>
              <div className={styles.icon}><Icon size={22} aria-hidden /></div>
              <h3>{title}</h3>
              <p>{line}</p>
              <strong>{label}</strong>
              <p>{enjoy}</p>
              <strong>Tools</strong>
              <p>{tools}</p>
            </div>
          </SideIn>
        ))}
      </div>
    </section>
  );
}
