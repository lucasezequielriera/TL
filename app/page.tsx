"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  Accordion,
  Anchor,
  Badge,
  Box,
  Burger,
  Button,
  Container,
  Drawer,
  Grid,
  Group,
  Paper,
  Stack,
  Text,
  Title,
  rem,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { PRESENTACION_POSTER_SRC, PRESENTACION_VIDEO_SRC } from "@/lib/media";
import { INSTAGRAM_URL, SITE_CREATOR_URL, WHATSAPP_URL } from "@/lib/seo";
import {
  IconBrandInstagram,
  IconBrandWhatsapp,
  IconCalendarEvent,
  IconHeartHandshake,
  IconLeaf,
  IconMessageCircleHeart,
  IconPlayerPlayFilled,
  IconSparkles,
  IconStarFilled,
  IconUsersGroup,
} from "@tabler/icons-react";

const WHATSAPP_ARIA_PHONE = "11 2366-3477";

const delicateStyle = {
  fontFamily: "var(--font-cormorant), Georgia, serif",
  fontWeight: 400,
  fontSize: rem(16),
  letterSpacing: "0.02em",
  lineHeight: 1.45,
} as const;

const kickerStyle = {
  fontFamily: "var(--font-manrope), system-ui, sans-serif",
  fontSize: rem(13),
  fontWeight: 700,
  letterSpacing: "0.06em",
  lineHeight: 1.2,
  textTransform: "uppercase",
} as const;

const fineSansStyle = {
  ...kickerStyle,
  fontWeight: 400,
  textTransform: "none",
} as const;

const NAV = [
  { label: "La Consultora", href: "#consultora" },
  { label: "Acompañamiento", href: "#acompanamiento" },
  { label: "El Proceso", href: "#proceso" },
  { label: "Testimonios", href: "#testimonios" },
  { label: "FAQ", href: "#faq" },
];

const CONTACTO_FILAS = [
  {
    id: "modalidad",
    texto: "Modalidad de Atención: Virtual",
    icon: "calendar" as const,
  },
  {
    id: "whatsapp",
    texto: "Whatsapp: +54 9 11 2366-3477",
    icon: "whatsapp" as const,
    href: WHATSAPP_URL,
  },
  {
    id: "instagram",
    texto: "Instagram: @tlconsultorapsicologica",
    icon: "instagram" as const,
    href: INSTAGRAM_URL,
  },
];

const PASOS = [
  { n: "1", title: "Contacto", text: "Me escribís por Mensaje Directo o Whatsapp al 11 2368 3477 para agendar tu primera sesión." },
  { n: "2", title: "Encuentro", text: "Nos encontramos de forma virtual para tu comodidad y así crear un espacio de empatía y conexión mutua." },
  { n: "3", title: "Proceso", text: "Trabajamos juntos desde el Counseling, a tu propio ritmo, enfocándonos en el presente y tus recursos." },
  { n: "4", title: "Transformación", text: "Lográs desaprender lo que no sirve, superás bloqueos y comenzás a diseñar quien querés ser." },
];

const AREAS = [
  {
    title: "Desarrollo personal",
    body: "Fortalecer recursos emocionales para vivir con más claridad y confianza.",
  },
  {
    title: "Superación de bloqueos",
    body: "Trabajar miedos, ansiedad y patrones repetitivos desde una mirada práctica.",
  },
  {
    title: "Procesos de cambio",
    body: "Acompañar transiciones, decisiones y nuevos desafíos con contención profesional.",
  },
];

const TESTIMONIOS = [
  {
    quote:
      "“Sentí que mi historia podía ser ordenada sin juicio. Me llevé herramientas reales para mi día a día.”",
    meta: "Martina V. · Sesiones virtuales",
  },
  {
    quote:
      "“En pocas semanas empecé a ver cambios concretos en mis vínculos y en mi forma de hablarme.”",
    meta: "Carlos P. · Supervisión de bienestar",
  },
  {
    quote:
      "“Lo que más valoro es la combinación entre empatía y método. Me sentí acompañada en serio.”",
    meta: "Silvia B. · Desarrollo personal",
  },
];

const FAQ_ITEMS = [
  {
    q: "¿Qué es el Counseling o Consultoría Psicológica?",
    a: [
      "El Counseling es una disciplina que brinda acompañamiento profesional mediante la escucha activa, la reflexión y el apoyo emocional.",
      "Se enfoca en personas que buscan superar bloqueos, desarrollar sus potenciales o atravesar procesos de cambio, centrándose siempre en el momento presente ('El poder de transformación está en el HOY')",
    ],
  },
  {
    q: "¿Cómo es la modalidad de las sesiones?",
    a: [
      "Podés elegir la modalidad virtual.",
      "Se acuerda según tu disponibilidad y objetivos.",
    ],
  },
  {
    q: "¿Cuánto dura el proceso de acompañamiento?",
    a: [
      "El tiempo de acompañamiento es único para cada persona. Mi filosofía de trabajo se basa en la premisa 'Tu proceso, tu ritmo'.",
      "No hay fórmulas mágicas, trabajaremos juntos el tiempo que necesites para potenciar tus recursos y alcanzar el bienestar que buscás.",
    ],
  },
];

function ContactoTexto({ texto }: { texto: string }) {
  const corte = texto.indexOf(":");
  if (corte === -1) return texto;
  return (
    <>
      <Text span fw={700} style={{ fontSize: "inherit", letterSpacing: "inherit" }}>
        {texto.slice(0, corte + 1)}
      </Text>
      <Text span fw={400} style={{ fontSize: "inherit", letterSpacing: "inherit" }}>
        {texto.slice(corte + 1)}
      </Text>
    </>
  );
}

function VioletInTitle({
  children,
  on = "dark",
}: {
  children: React.ReactNode;
  on?: "dark" | "light";
}) {
  const color =
    on === "dark"
      ? "var(--mantine-color-violetPop-7)"
      : "var(--mantine-color-violetPop-1)";
  return (
    <span
      style={{
        color,
        fontWeight: 900,
        fontSize: "inherit",
        lineHeight: "inherit",
        fontFamily: "inherit",
        WebkitTextStroke: "0.28px currentColor",
      }}
    >
      {children}
    </span>
  );
}

function SectionShell({
  id,
  children,
}: {
  id?: string;
  children: React.ReactNode;
}) {
  return (
    <Box component="section" id={id} py={{ base: 48, sm: 56, md: 80 }} className="tl-section">
      <Container size="lg" px={{ base: "xs", xs: "sm", md: "md" }}>
        {children}
      </Container>
    </Box>
  );
}

export default function Home() {
  const [menu, menuHandlers] = useDisclosure(false);
  const [consultoraVideoPlaying, setConsultoraVideoPlaying] = useState(false);
  const consultoraVideoRef = useRef<HTMLVideoElement>(null);
  const procesoRef = useRef<HTMLDivElement>(null);
  const [procesoVisible, setProcesoVisible] = useState(false);
  const areasRef = useRef<HTMLDivElement>(null);
  const [areasVisible, setAreasVisible] = useState(false);
  const testimoniosRef = useRef<HTMLDivElement>(null);
  const [testimoniosVisible, setTestimoniosVisible] = useState(false);

  useEffect(() => {
    const node = procesoRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setProcesoVisible(true);
        observer.disconnect();
      },
      { threshold: 0.35 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const node = areasRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setAreasVisible(true);
        observer.disconnect();
      },
      { threshold: 0.3 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const node = testimoniosRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setTestimoniosVisible(true);
        observer.disconnect();
      },
      { threshold: 0.3 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const playConsultoraVideo = () => {
    const video = consultoraVideoRef.current;
    if (!video) return;
    setConsultoraVideoPlaying(true);
    if (!video.getAttribute("src")) {
      video.preload = "auto";
      video.src = PRESENTACION_VIDEO_SRC;
    }
    video.muted = false;
    void video.play().catch(() => {});
  };

  return (
    <Box component="main" mih="100vh" className="site-shell tl-page-root">
      <Box className="site-bg" aria-hidden="true">
        <Box className="site-bg-mesh" aria-hidden="true" />
        <Box className="site-orb site-orb-a" />
        <Box className="site-orb site-orb-b" />
        <Box className="site-orb site-orb-c" />
      </Box>

      <Box component="header" w="100%" pos="sticky" top={0} className="tl-header">
        <Container fluid px={{ base: "sm", md: "xl" }} py={{ base: 8, md: 10 }}>
          <Group justify="space-between" align="center" wrap="nowrap" gap="sm">
            <Anchor
              href="#inicio"
              underline="never"
              c="slate.9"
              style={{ minWidth: 0, flex: "1 1 auto" }}
            >
              <Group gap="sm" wrap="nowrap" align="center" style={{ minWidth: 0 }}>
                <Image
                  src="/logo.PNG"
                  alt="Thompson Lorena"
                  width={142}
                  height={40}
                  sizes="(max-width: 480px) 110px, 142px"
                  style={{
                    height: "clamp(30px, 7vw, 36px)",
                    width: "auto",
                    maxWidth: "min(132px, 36vw)",
                    borderRadius: 8,
                  }}
                  priority
                />
                <Box visibleFrom="sm" style={{ minWidth: 0 }}>
                  <Text
                    fw={500}
                    c="slate.9"
                    lh={1}
                    style={{
                      fontFamily: "var(--font-cormorant), Georgia, serif",
                      fontSize: rem(26),
                      letterSpacing: "0.01em",
                      fontOpticalSizing: "auto",
                    }}
                  >
                    Thompson Lorena
                  </Text>
                  <Text
                    size="xs"
                    c="slate.5"
                    tt="uppercase"
                    lh={1.2}
                    style={{
                      ...delicateStyle,
                      fontSize: rem(11),
                      letterSpacing: "0.16em",
                      lineHeight: 1.2,
                      marginTop: rem(3),
                    }}
                  >
                    Consultora Psicológica
                  </Text>
                </Box>
              </Group>
            </Anchor>

            <Group gap={4} wrap="nowrap" justify="flex-end" style={{ flexShrink: 0 }}>
              <Group gap={2} visibleFrom="md" wrap="nowrap">
                {NAV.map((item) => (
                  <Anchor
                    key={item.href}
                    href={item.href}
                    size="sm"
                    c="slate.7"
                    fw={500}
                    underline="never"
                    className="tl-nav-link"
                  >
                    {item.label}
                  </Anchor>
                ))}
              </Group>

              <Button
                component="a"
                href="#turnos"
                size="sm"
                color="violetPop"
                radius="xl"
                visibleFrom="sm"
                className="tl-nav-cta"
                ml={{ base: 0, md: "sm" }}
              >
                Turnos
              </Button>
              <Burger
                opened={menu}
                onClick={menuHandlers.toggle}
                hiddenFrom="md"
                aria-label="Menú"
                color="slate.7"
                size="sm"
              />
            </Group>
          </Group>
        </Container>
      </Box>

      <Drawer
        opened={menu}
        onClose={menuHandlers.close}
        position="right"
        title="Menú"
        padding="md"
        hiddenFrom="md"
        size="min(100%, 20rem)"
        radius="md"
      >
        <Stack gap={6}>
          {NAV.map((item) => (
            <Anchor
              key={item.href}
              href={item.href}
              size="md"
              underline="never"
              className="tl-nav-drawer-link"
              onClick={menuHandlers.close}
            >
              {item.label}
            </Anchor>
          ))}
          <Button
            component="a"
            href="#turnos"
            color="violetPop"
            size="md"
            fullWidth
            mt="sm"
            onClick={menuHandlers.close}
          >
            Turnos
          </Button>
        </Stack>
      </Drawer>

      <Box id="inicio" py={{ base: 28, sm: 40, md: 56 }} className="tl-hero-section">
        <Container size="lg" px={{ base: "xs", xs: "sm", md: "md" }}>
          <Grid align="center" gap={{ base: "md", md: "xl" }} className="tl-hero-reveal">
            <Grid.Col span={{ base: 12, md: 7 }}>
              <Stack gap="lg" className="tl-hero-copy">
                <Group gap="xs" wrap="wrap">
                  <Badge
                    color="electric"
                    variant="light"
                    leftSection={<IconCalendarEvent size={12} />}
                  >
                    Modalidad Virtual
                  </Badge>
                </Group>
                <Title
                  order={1}
                  c="slate.9"
                  maw={680}
                  w="100%"
                  fz={{ base: rem(40), xs: rem(46), sm: rem(58), md: rem(72) }}
                  lh={{ base: 1.1, sm: 1.08, md: 1.06 }}
                  style={{ textWrap: "balance", overflowWrap: "anywhere" }}
                >
                  Tu historia no es
                  <br />
                  <VioletInTitle>tu destino.</VioletInTitle>
                </Title>
                <Text c="slate.6" maw={610} style={{ ...delicateStyle, overflowWrap: "anywhere" }}>
                  ¿Sentís que tu pasado o tus circunstancias actuales definen tu futuro? A menudo nos convencemos de que las cosas "no son así", pero la realidad es que tenés el poder de transformar tu presente. Porque tu historia no es tu destino, es simplemente el lugar desde donde hoy podés elegir un camino diferente.
                </Text>
                <Stack gap="md" w="100%" hiddenFrom="sm">
                  <Button
                    component="a"
                    href="#turnos"
                    color="violetPop"
                    size="lg"
                    radius="xl"
                    fullWidth
                    styles={{ root: kickerStyle }}
                  >
                    Agendar sesión inicial
                  </Button>
                  <Button
                    component="a"
                    href="#consultora"
                    variant="default"
                    size="lg"
                    radius="xl"
                    fullWidth
                    styles={{ root: kickerStyle }}
                  >
                    Ver enfoque
                  </Button>
                </Stack>
                <Group gap="md" wrap="wrap" visibleFrom="sm">
                  <Button
                    component="a"
                    href="#turnos"
                    color="violetPop"
                    size="lg"
                    radius="xl"
                    styles={{ root: kickerStyle }}
                  >
                    Agendar sesión inicial
                  </Button>
                  <Button
                    component="a"
                    href="#consultora"
                    variant="default"
                    size="lg"
                    radius="xl"
                    styles={{ root: kickerStyle }}
                  >
                    Ver enfoque
                  </Button>
                </Group>
              </Stack>
            </Grid.Col>

            <Grid.Col span={{ base: 12, md: 5 }} className="tl-hero-aside">
              <Paper
                p={{ base: "lg", sm: "xl" }}
                radius="xl"
                withBorder
                className="hero-profile-card tl-hero-card"
                mt={{ base: "xs", md: 0 }}
              >
                <Box className="hero-profile-avatar">
                  <Image
                    src="/icono-lorena.jpg"
                    alt="Lorena Thompson, consultora psicológica"
                    fill
                    sizes="80px"
                    priority
                    style={{ objectFit: "cover" }}
                  />
                </Box>
                <Stack gap={4} mt="xl" ta="center">
                  <Text
                    c="slate.8"
                    lh={1}
                    style={{
                      fontFamily: "var(--font-cormorant), Georgia, serif",
                      fontSize: rem(26),
                      fontWeight: 500,
                      letterSpacing: "0.01em",
                      fontOpticalSizing: "auto",
                    }}
                  >
                    Clr. Thompson Lorena
                  </Text>
                  <Text size="xs" tt="uppercase" c="slate.5" fw={600}>
                    Consultora Psicológica
                  </Text>
                </Stack>
                <Paper mt="md" p="sm" radius="md" className="soft-frame-inner">
                  <Text
                    c="slate.6"
                    ta="center"
                    lh={1.35}
                    style={{
                      fontFamily: "var(--font-cormorant), Georgia, serif",
                      fontSize: rem(16),
                      fontWeight: 400,
                      letterSpacing: "0.02em",
                    }}
                  >
                    “El día es <span style={{ fontWeight: 500 }}>HOY</span> y el{" "}
                    <span style={{ fontWeight: 500 }}>MOMENTO</span> ahora.
                    <br />
                    Empezamos cuando vos estés lista.”
                  </Text>
                </Paper>
              </Paper>
            </Grid.Col>
          </Grid>
        </Container>
      </Box>

      <Box py={{ base: 36, sm: 42, md: 54 }} bg="violetPop.8" className="tl-band-cta">
        <Container size="md" px={{ base: "xs", sm: "md" }}>
          <Stack align="center" gap="sm">
            <Badge
              color="violetPop"
              variant="light"
              leftSection={<IconSparkles size={12} />}
            >
              La protagonista de la transformación, sos vos
            </Badge>
            <Title
              order={2}
              c="white"
              ta="center"
              fz={{ base: rem(22), xs: rem(24), sm: rem(27), md: rem(29) }}
              lh={{ base: 1.25, md: 1.14 }}
              px={{ base: "xs", sm: 0 }}
              style={{ textWrap: "balance", overflowWrap: "anywhere" }}
            >
              ¿Estás lista para el{" "}
              <VioletInTitle on="light">reencuentro</VioletInTitle>?
            </Title>
            <Text
              c="violetPop.1"
              ta="center"
              px={{ base: "xs", sm: 0 }}
              style={{ ...delicateStyle, overflowWrap: "anywhere" }}
            >
              No se trata de olvidar lo que viviste, sino de aprender a vivir mejor con ello.<br></br>Hacé click en el botón de abajo y agendamos tu primera sesión. Es momento de que tu historia trabaje a tu favor.
            </Text>
            <Box w="100%" maw={rem(320)} mx="auto" mt="xs">
              <Button
                component="a"
                href="#turnos"
                color="white"
                c="violetPop.8"
                size="lg"
                radius="xl"
                fullWidth
                styles={{ root: kickerStyle }}
              >
                Coordinar primera sesión
              </Button>
            </Box>
          </Stack>
        </Container>
      </Box>

      <SectionShell id="consultora">
        <Grid gap={{ base: "lg", md: "xl" }} align="center">
          <Grid.Col span={{ base: 12, md: 5 }} order={{ base: 2, md: 1 }}>
              <Box
                pos="relative"
                w="100%"
                mx="auto"
                maw={{ base: rem(280), sm: rem(340), md: rem(420) }}
                className="tl-video-card"
                style={{
                  aspectRatio: "9 / 16",
                  minHeight: rem(200),
                  borderRadius: rem(18),
                  overflow: "hidden",
                }}
              >
                <video
                  ref={consultoraVideoRef}
                  poster={PRESENTACION_POSTER_SRC}
                  playsInline
                  preload="none"
                  controls={consultoraVideoPlaying}
                  muted={false}
                  title="Presentación — Lorena Thompson"
                  style={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    background: "transparent",
                  }}
                />
                {!consultoraVideoPlaying && (
                  <Box
                    component="button"
                    type="button"
                    onClick={playConsultoraVideo}
                    aria-label="Reproducir video de presentación"
                    style={{
                      position: "absolute",
                      inset: 0,
                      zIndex: 1,
                      display: "grid",
                      placeItems: "center",
                      cursor: "pointer",
                      border: "none",
                      padding: 0,
                      background: "transparent",
                    }}
                  >
                    <Box
                      style={{
                        width: rem(56),
                        height: rem(56),
                        borderRadius: "50%",
                        display: "grid",
                        placeItems: "center",
                        background: "rgba(255,255,255,0.62)",
                        boxShadow:
                          "0 8px 28px rgba(15, 23, 42, 0.18), 0 0 0 1px rgba(255,255,255,0.35)",
                      }}
                    >
                      <IconPlayerPlayFilled
                        size={28}
                        color="var(--mantine-color-violetPop-7)"
                        stroke={1.35}
                        style={{ marginLeft: rem(3) }}
                      />
                    </Box>
                  </Box>
                )}
              </Box>
          </Grid.Col>
          <Grid.Col span={{ base: 12, md: 7 }} order={{ base: 1, md: 2 }}>
            <Badge
              color="violetPop"
              variant="light"
              mb="sm"
              leftSection={<IconHeartHandshake size={12} />}
            >
              La consultora
            </Badge>
            <Title
              order={2}
              c="slate.9"
              mb="sm"
              fz={{ base: rem(30), xs: rem(34), sm: rem(38), md: rem(40) }}
              lh={{ base: 1.12, md: 1.06 }}
              style={{ textWrap: "balance", overflowWrap: "anywhere" }}
            >
              Acompañamiento profesional desde el{" "}
              <VioletInTitle>
                <span style={{ fontSize: "0.84em" }}>COUNSELING.</span>
              </VioletInTitle>
            </Title>
            <Text c="slate.6" style={{ ...delicateStyle, overflowWrap: "anywhere" }}>
              Soy Lorena Thompson, y desde la Consultoría Psicológica, mi propósito es brindarte un espacio de escucha genuina y herramientas concretas. Mi enfoque humanista, está diseñado para que logres reencontrarte con tus propios recursos, superes esos bloqueos que te detienen y empieces a tomar acciones reales hacia el bienestar que buscás.
            </Text>
            <Grid mt="md" gap="sm">
              <Grid.Col span={{ base: 12, sm: 6 }}>
                <Paper p="md" radius="md" withBorder className="soft-frame">
                  <Group gap={6} mb={4}>
                    <IconMessageCircleHeart
                      size={15}
                      color="var(--mantine-color-violetPop-6)"
                    />
                    <Text c="slate.8" style={kickerStyle}>
                      Escucha activa
                    </Text>
                  </Group>
                  <Text c="slate.6" mt={8} style={fineSansStyle}>
                    Un espacio profesional para vos.
                  </Text>
                </Paper>
              </Grid.Col>
              <Grid.Col span={{ base: 12, sm: 6 }}>
                <Paper p="md" radius="md" withBorder className="soft-frame">
                  <Group gap={6} mb={4}>
                    <IconSparkles
                      size={15}
                      color="var(--mantine-color-violetPop-6)"
                    />
                    <Text c="slate.8" style={kickerStyle}>
                      Transformación
                    </Text>
                  </Group>
                  <Text c="slate.6" mt={8} style={fineSansStyle}>
                    A tu ritmo y con objetivos claros.
                  </Text>
                </Paper>
              </Grid.Col>
            </Grid>
          </Grid.Col>
        </Grid>
      </SectionShell>

      <SectionShell id="proceso">
        <Stack gap="xs" align="center" mb="xl" className="tl-section-head" px={{ base: "xs", sm: 0 }}>
          <Title
            order={2}
            c="slate.9"
            ta="center"
            fz={{ base: rem(30), xs: rem(34), sm: rem(38), md: rem(40) }}
            lh={{ base: 1.12, md: 1.06 }}
            style={{ textWrap: "balance", overflowWrap: "anywhere" }}
          >
            Tu <VioletInTitle>proceso</VioletInTitle>, tu{" "}
            <VioletInTitle>ritmo</VioletInTitle>
          </Title>
          <Text c="slate.6" ta="center" style={{ ...delicateStyle, overflowWrap: "anywhere" }}>
            Un acompañamiento de escucha, empático y sin juicios.
          </Text>
        </Stack>
        <Box
          ref={procesoRef}
          className={`proceso-pasos-wrap${procesoVisible ? " is-visible" : ""}`}
          pos="relative"
        >
          <Box className="proceso-pasos-connector proceso-pasos-connector--a" aria-hidden />
          <Box className="proceso-pasos-connector proceso-pasos-connector--b" aria-hidden />
          <Box className="proceso-pasos-connector proceso-pasos-connector--c" aria-hidden />
          <Grid gap="md" className="proceso-pasos-grid">
          {PASOS.map((paso, index) => (
            <Grid.Col
              key={paso.n}
              span={{ base: 12, sm: 6, md: 3 }}
              className="proceso-paso-col"
              style={{ animationDelay: `${index * 0.85}s` }}
            >
              <Stack align="center" gap={8} pos="relative" style={{ zIndex: 1 }}>
                {paso.n === "4" ? (
                  <Box
                    w={52}
                    h={52}
                    style={{
                      borderRadius: 999,
                      background:
                        "linear-gradient(145deg, var(--mantine-color-violetPop-5), var(--mantine-color-violetPop-7))",
                      border: "1px solid rgba(255, 255, 255, 0.28)",
                      display: "grid",
                      placeItems: "center",
                      position: "relative",
                      zIndex: 2,
                      boxShadow:
                        "0 8px 22px rgba(103, 79, 163, 0.38), inset 0 1px 0 rgba(255, 255, 255, 0.22), 0 0 0 4px rgba(247, 249, 255, 0.96)",
                    }}
                  >
                    <IconLeaf size={22} color="#fff" stroke={1.5} />
                  </Box>
                ) : (
                  <Box
                    w={52}
                    h={52}
                    style={{
                      borderRadius: 999,
                      border: "2px solid var(--mantine-color-violetPop-4)",
                      backgroundColor: "#f4f7fd",
                      display: "grid",
                      placeItems: "center",
                      position: "relative",
                      zIndex: 2,
                      boxShadow: "0 0 0 3px rgba(247, 249, 255, 0.95)",
                    }}
                  >
                    <Text
                      component="span"
                      fz={20}
                      fw={700}
                      lh={1}
                      c="violetPop.8"
                      style={{
                        fontFamily: "var(--font-manrope), system-ui, sans-serif",
                        fontVariantNumeric: "tabular-nums",
                        letterSpacing: "-0.02em",
                      }}
                    >
                      {paso.n}
                    </Text>
                  </Box>
                )}
                <Text c="slate.8" style={kickerStyle}>
                  {paso.title}
                </Text>
                <Text
                  c="slate.6"
                  ta="center"
                  style={fineSansStyle}
                >
                  {paso.text}
                </Text>
              </Stack>
            </Grid.Col>
          ))}
          </Grid>
        </Box>
      </SectionShell>

      <SectionShell id="acompanamiento">
        <Stack
          align="center"
          gap="xs"
          mb="xl"
          className="tl-section-head"
          px={{ base: "xs", sm: 0 }}
        >
          <Title
            order={2}
            c="slate.9"
            ta="center"
            fz={{ base: rem(30), xs: rem(34), sm: rem(38), md: rem(40) }}
            lh={{ base: 1.12, md: 1.06 }}
            style={{ textWrap: "balance", overflowWrap: "anywhere" }}
          >
            Áreas de <VioletInTitle>Acompañamiento</VioletInTitle>
          </Title>
          <Text c="slate.6" ta="center" maw={700} style={{ ...delicateStyle, overflowWrap: "anywhere" }}>
            Un proceso centrado en el desarrollo personal, enfocado en el presente
            y orientado a la acción y bienestar.
          </Text>
        </Stack>
        <Box
          ref={areasRef}
          className={`tl-areas-grid${areasVisible ? " is-visible" : ""}`}
        >
        <Grid gap={{ base: "md", md: "lg" }}>
          {AREAS.map((item, index) => (
            <Grid.Col
              key={item.title}
              span={{ base: 12, md: 4 }}
              className="tl-areas-col"
              style={{ animationDelay: `${index * 0.22}s` }}
            >
              <Paper
                p={{ base: "md", sm: "lg" }}
                radius="xl"
                withBorder
                className="soft-frame area-acomp-card"
              >
                <Group gap="sm" mb="xs" wrap="nowrap" align="flex-start">
                  <Box className="area-acomp-card__icon" aria-hidden="true">
                    <IconUsersGroup
                      size={17}
                      color="var(--mantine-color-violetPop-6)"
                      stroke={1.65}
                    />
                  </Box>
                  <Text c="slate.8" style={{ ...kickerStyle, flex: 1, minWidth: 0 }}>
                    {item.title}
                  </Text>
                </Group>
                <Text c="slate.6" style={delicateStyle}>
                  {item.body}
                </Text>
              </Paper>
            </Grid.Col>
          ))}
        </Grid>
        </Box>
      </SectionShell>

      <SectionShell id="testimonios">
        <Stack align="center" gap="xs" mb="xl" className="tl-section-head" px={{ base: "xs", sm: 0 }}>
          <Title
            order={2}
            c="slate.9"
            ta="center"
            fz={{ base: rem(30), xs: rem(34), sm: rem(38), md: rem(40) }}
            lh={{ base: 1.12, md: 1.06 }}
            style={{ textWrap: "balance", overflowWrap: "anywhere" }}
          >
            <VioletInTitle>Testimonios</VioletInTitle> de Consultantes
          </Title>
          <Text c="slate.6" ta="center" style={{ ...delicateStyle, overflowWrap: "anywhere" }}>
            Transformaciones impulsadas por un espacio de escucha activa y empática.
          </Text>
        </Stack>
        <Box
          ref={testimoniosRef}
          className={`tl-quotes${testimoniosVisible ? " is-visible" : ""}`}
        >
        <Grid gap={{ base: "md", md: "lg" }}>
          {TESTIMONIOS.map((item, cardIndex) => (
            <Grid.Col key={item.meta} span={{ base: 12, md: 4 }}>
              <Paper
                p={{ base: "md", sm: "lg" }}
                radius="xl"
                withBorder
                className="soft-frame tl-quote-card"
              >
                <Group gap={4} mb="sm">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Box
                      key={`${item.meta}-star-${i}`}
                      component="span"
                      className="tl-star"
                      style={{ animationDelay: `${cardIndex * 0.28 + i * 0.08}s` }}
                    >
                      <IconStarFilled size={14} color="#FACC15" />
                    </Box>
                  ))}
                </Group>
                <Text size="sm" c="slate.7" lh={1.75} style={{ overflowWrap: "anywhere" }}>
                  {item.quote}
                </Text>
                <Text size="xs" c="slate.5" mt="md" fw={600}>
                  {item.meta}
                </Text>
              </Paper>
            </Grid.Col>
          ))}
        </Grid>
        </Box>
      </SectionShell>

      <SectionShell id="faq">
        <Stack align="center" gap="xs" mb="xl" className="tl-section-head" px={{ base: "xs", sm: 0 }}>
          <Title
            order={2}
            c="slate.9"
            ta="center"
            fz={{ base: rem(30), xs: rem(34), sm: rem(38), md: rem(40) }}
            lh={{ base: 1.12, md: 1.06 }}
            style={{ textWrap: "balance", overflowWrap: "anywhere" }}
          >
            Preguntas <VioletInTitle>Frecuentes</VioletInTitle>
          </Title>
        </Stack>
        <Container size="sm" px={0} w="100%">
          <Accordion
            variant="separated"
            radius="md"
            chevronPosition="right"
            classNames={{
              item: "tl-faq-item",
              control: "tl-faq-control",
              chevron: "tl-faq-chevron",
              panel: "tl-faq-panel",
            }}
          >
            {FAQ_ITEMS.map((item) => (
              <Accordion.Item key={item.q} value={item.q}>
                <Accordion.Control>
                  <Text
                    c="slate.8"
                    pr="xs"
                    style={{
                      fontFamily: "var(--font-manrope), system-ui, sans-serif",
                      fontSize: rem(16),
                      fontWeight: 500,
                      letterSpacing: "-0.011em",
                      lineHeight: 1.35,
                      overflowWrap: "anywhere",
                    }}
                  >
                    {item.q}
                  </Text>
                </Accordion.Control>
                <Accordion.Panel>
                  <Stack gap={12} mt={10}>
                    {item.a.map((paragraph) => (
                      <Text
                        key={paragraph}
                        c="slate.6"
                        style={{ ...fineSansStyle, lineHeight: 1.55, overflowWrap: "anywhere" }}
                      >
                        {paragraph}
                      </Text>
                    ))}
                  </Stack>
                </Accordion.Panel>
              </Accordion.Item>
            ))}
          </Accordion>
        </Container>
      </SectionShell>

      <Box py={{ base: 48, sm: 56, md: 72 }} className="tl-mid-cta">
        <Container size="sm" px={{ base: "xs", sm: "md" }}>
          <Stack align="center" gap="xs">
            <Title
              order={2}
              c="slate.9"
              ta="center"
              fz={{ base: rem(30), xs: rem(34), sm: rem(38), md: rem(40) }}
              lh={{ base: 1.12, md: 1.06 }}
              style={{ textWrap: "balance", overflowWrap: "anywhere" }}
            >
              El momento es <VioletInTitle>ahora</VioletInTitle>
            </Title>
            <Text c="slate.6" ta="center" style={{ ...delicateStyle, overflowWrap: "anywhere" }}>
              Empezamos a diseñar tu futuro cuando vos estés lista.
            </Text>
            <Box w="100%" maw={rem(320)} mx="auto" mt="sm">
              <Button
                component="a"
                href="#turnos"
                color="violetPop"
                size="lg"
                radius="xl"
                fullWidth
                styles={{ root: kickerStyle }}
              >
                Coordinar primera sesión
              </Button>
            </Box>
          </Stack>
        </Container>
      </Box>

      <SectionShell id="turnos">
        <Grid gap={{ base: "lg", md: "xl" }} align="start" justify="center">
          <Grid.Col span={{ base: 12, md: 8, lg: 7 }}>
            <Title
              order={2}
              c="slate.9"
              mb="sm"
              fz={{ base: rem(30), xs: rem(34), sm: rem(38), md: rem(40) }}
              lh={{ base: 1.12, md: 1.06 }}
              style={{ textWrap: "balance", overflowWrap: "anywhere" }}
            >
              <VioletInTitle>Contacto</VioletInTitle> y{" "}
              <VioletInTitle>Ubicación</VioletInTitle>
            </Title>
            <Text c="slate.6" mb="lg" style={{ ...delicateStyle, overflowWrap: "anywhere" }}>
              Escribime para coordinar tu primera sesión. Podés contactarme por
              WhatsApp, correo o redes sociales.
            </Text>
            {CONTACTO_FILAS.map((row) => (
              <Paper
                key={row.id}
                p={{ base: "sm", sm: "md" }}
                radius="md"
                withBorder
                className="soft-frame"
                mb="sm"
              >
                <Group gap="sm" wrap="nowrap" align="center" justify="flex-start">
                  <Box className="area-acomp-card__icon" aria-hidden="true">
                    {row.icon === "calendar" && (
                      <IconCalendarEvent
                        size={17}
                        color="var(--mantine-color-violetPop-6)"
                        stroke={1.65}
                      />
                    )}
                    {row.icon === "whatsapp" && (
                      <IconBrandWhatsapp
                        size={17}
                        color="var(--mantine-color-violetPop-6)"
                        stroke={1.65}
                      />
                    )}
                    {row.icon === "instagram" && (
                      <IconBrandInstagram
                        size={17}
                        color="var(--mantine-color-violetPop-6)"
                        stroke={1.65}
                      />
                    )}
                  </Box>
                  {"href" in row && row.href ? (
                    <Anchor
                      href={row.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      c="slate.8"
                      underline="hover"
                      style={{ ...kickerStyle, flex: 1, minWidth: 0 }}
                    >
                      <ContactoTexto texto={row.texto} />
                    </Anchor>
                  ) : (
                    <Text c="slate.8" style={{ ...kickerStyle, flex: 1, minWidth: 0 }}>
                      <ContactoTexto texto={row.texto} />
                    </Text>
                  )}
                </Group>
              </Paper>
            ))}
          </Grid.Col>
        </Grid>
      </SectionShell>

      <Box
        pt={{ base: "lg", sm: "xl" }}
        pb={rem(6)}
        bg="#1d1a2b"
        className="tl-footer-site"
      >
        <Container size="lg" px={{ base: "xs", sm: "md" }}>
          <Stack gap={2} align="center" ta="center">
            <Text
              c="white"
              style={{
                fontFamily: "var(--font-cormorant), Georgia, serif",
                fontWeight: 700,
                fontSize: rem(22),
                lineHeight: 1.06,
                letterSpacing: "-0.03em",
                WebkitFontSmoothing: "antialiased",
                WebkitTextStroke: "0.36px currentColor",
              }}
            >
              Counselor Thompson Lorena
            </Text>
            <Text c="white" mt={10} style={{ ...kickerStyle, fontWeight: 400, fontSize: rem(12) }}>
              Consultora Psicológica · Desarrollo personal y bienestar
            </Text>
            <Text mt={22} tt="uppercase" c="rgba(255,255,255,0.48)" fz={rem(10)} lh={1.3}>
              Sitio web creado por:{" "}
              <Anchor
                href={SITE_CREATOR_URL}
                target="_blank"
                rel="author noopener noreferrer"
                c="white"
                underline="hover"
                fw={600}
                fz={rem(10)}
                lh={1.3}
              >
                Lucas Riera
              </Anchor>
            </Text>
          </Stack>
        </Container>
      </Box>

      <Button
        component="a"
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Abrir WhatsApp, número ${WHATSAPP_ARIA_PHONE}`}
        className="wa-floating-btn"
        leftSection={<IconBrandWhatsapp size={26} stroke={1.6} />}
        size="md"
        radius="xl"
        styles={{
          root: {
            position: "fixed",
            bottom: "max(18px, env(safe-area-inset-bottom, 0px) + 14px)",
            right: "max(18px, env(safe-area-inset-right, 0px) + 14px)",
            zIndex: 200,
            width: 56,
            height: 56,
            minWidth: 56,
            minHeight: 56,
            padding: 0,
            backgroundColor: "transparent",
            backgroundImage:
              "linear-gradient(180deg, rgba(67, 229, 127, 0.88) 0%, rgba(37, 211, 102, 0.84) 55%, rgba(22, 184, 84, 0.88) 100%)",
            backdropFilter: "blur(8px)",
            WebkitBackdropFilter: "blur(8px)",
            color: "#fff",
            border: "1px solid rgba(255, 255, 255, 0.45)",
            boxShadow:
              "0 12px 28px rgba(18, 140, 68, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.45)",
            transition: "transform 0.25s cubic-bezier(0.33, 1.3, 0.64, 1), filter 0.2s ease",
          },
          section: {
            margin: 0,
          },
        }}
      />
    </Box>
  );
}
