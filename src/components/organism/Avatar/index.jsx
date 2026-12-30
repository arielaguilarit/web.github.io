import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { ContainerAvatar, Icons, Img } from "./styles";

const Avatar = () => {
  return (
    <ContainerAvatar>
      <p className="eyebrow">Technical Lead</p>
      <strong className="profile-name">Ariel Aguilar</strong>
      <Img
        src="https://avatars.githubusercontent.com/u/1995779?v=4"
        alt="Ariel Aguilar"
        width="104"
        height="104"
        loading="lazy"
      />
      <p>Más de diez años en desarrollo full stack, integración de sistemas y liderazgo técnico.</p>
      <p className="availability">Plataformas · Arquitectura · Equipos</p>
      <Icons>
        <a
          href="https://github.com/arielaguilarit/"
          data-analytics-action="avatar-github"
          target="_blank"
          rel="noreferrer"
          aria-label="Visitar perfil de GitHub de Ariel Aguilar"
        >
          <FaGithub size={25} />
        </a>
        <a
          href="https://www.linkedin.com/in/arielaguilarti/"
          data-analytics-action="avatar-linkedin"
          target="_blank"
          rel="noreferrer"
          aria-label="Visitar perfil de LinkedIn de Ariel Aguilar"
        >
          <FaLinkedin size={25} />
        </a>
        <a
          href="mailto:ariel.aguilarit@gmail.com"
          data-analytics-action="avatar-email"
          aria-label="Enviar correo a Ariel Aguilar"
        >
          <MdEmail size={27} />
        </a>
      </Icons>
    </ContainerAvatar>
  );
};

export default Avatar;
