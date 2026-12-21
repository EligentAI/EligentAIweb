import Image from "next/image";
import type { ClientProject } from "@/lib/work";
import styles from "./preview.module.css";

export default function ProjectPreview({ project, priority = true }: { project: ClientProject; priority?: boolean }) {
  return (
    <div className={styles.stage} data-project={project.slug}>
      <div className={styles.laptop}>
        <Image
          src={`/work/${project.slug}.jpg`}
          alt={`${project.name} homepage on a laptop`}
          width={1265}
          height={712}
          sizes="(min-width: 1280px) 460px, (min-width: 768px) 37vw, 76vw"
          priority={priority}
        />
      </div>
      <div className={styles.phone}>
        <Image
          src={`/work/${project.slug}-mobile.jpg`}
          alt={`${project.name} mobile homepage`}
          width={375}
          height={812}
          sizes="(min-width: 768px) 120px, 19vw"
        />
      </div>
    </div>
  );
}
