// =====================================================================
// RENTAL CATALOGUE — the equipment on the /rental page.
// This is the REAL inventory from the original fly-sub.com rental
// page: 16 categories, 85 items, each with its original photo.
//
// HOW TO EDIT:
//  - Add an item: drop its photo in src/assets/images/rental/items/,
//    import it below, and add { name, image } to the right category.
//  - Add a category: copy a whole { name, items } block.
// =====================================================================
import type { ImageMetadata } from 'astro';

import imgDhnDu10K from '../assets/images/rental/items/dhn-du10k.jpg';
import imgOptomaS336 from '../assets/images/rental/items/optoma-s336.jpg';
import imgViewsonicPs502W from '../assets/images/rental/items/viewsonic-ps502w.jpg';
import imgLgPg60G from '../assets/images/rental/items/lg-pg60g.jpg';
import imgLaserCubeLc2000 from '../assets/images/rental/items/laser-cube-lc-2000.jpg';
import imgOculusGo from '../assets/images/rental/items/oculus-go.jpg';
import img40Screen from '../assets/images/rental/items/40-screen.jpg';
import img65Screen from '../assets/images/rental/items/65-screen.jpg';
import img85Screen from '../assets/images/rental/items/85-screen.jpg';
import imgPanasonicXx from '../assets/images/rental/items/panasonic-xx.jpg';
import img32TouchScreen from '../assets/images/rental/items/32-touch-screen.jpg';
import imgViewsonicTd2230 from '../assets/images/rental/items/viewsonic-td2230.jpg';
import imgP391 from '../assets/images/rental/items/p3-91.jpg';
import imgP481 from '../assets/images/rental/items/p4-81.jpg';
import imgP156 from '../assets/images/rental/items/p1-56.jpg';
import imgP10 from '../assets/images/rental/items/p10.jpg';
import imgOutdoorPanel from '../assets/images/rental/items/outdoor-panel.jpg';
import imgModioM19 from '../assets/images/rental/items/modio-m19.jpg';
import imgHpLaptop from '../assets/images/rental/items/hp-laptop.jpg';
import imgDesktopJuolgsfA320M52H from '../assets/images/rental/items/desktop-juolgsf-a320m-52h.jpg';
import imgDesktopN3LfffqA320MS2H from '../assets/images/rental/items/desktop-n3lfffq-a320m-s2h.jpg';
import imgDellThunderboltDockWd19Tbs from '../assets/images/rental/items/dell-thunderbolt-dock-wd19tbs.jpg';
import imgRaspberryPi3ModelB from '../assets/images/rental/items/raspberry-pi-3-model-b.jpg';
import imgRaspberryPi4ModelB from '../assets/images/rental/items/raspberry-pi-4-model-b.jpg';
import imgRaspberryPi400 from '../assets/images/rental/items/raspberry-pi-400.jpg';
import img35TftDisplayTouchScreenForRaspberryPi from '../assets/images/rental/items/3-5-tft-display-touch-screen-for-raspberry-pi.jpg';
import imgArduinoUno from '../assets/images/rental/items/arduino-uno.jpg';
import imgArduinoMega2560Rev3 from '../assets/images/rental/items/arduino-mega-2560-rev3.jpg';
import imgLolinNodemcuV3 from '../assets/images/rental/items/lolin-nodemcu-v3.jpg';
import imgAkaiApc40Mkii from '../assets/images/rental/items/akai-apc40-mkii.jpg';
import imgYdlidarX4 from '../assets/images/rental/items/ydlidar-x4.jpg';
import imgYdlidarX4Pro from '../assets/images/rental/items/ydlidar-x4pro.jpg';
import imgSlamtecA1 from '../assets/images/rental/items/slamtec-a1.jpg';
import imgLogitechBrio from '../assets/images/rental/items/logitech-brio.jpg';
import imgLogitechC615Webcam from '../assets/images/rental/items/logitech-c615-webcam.jpg';
import imgEzcoolCwc427 from '../assets/images/rental/items/ezcool-cwc427.jpg';
import imgAttomWebcam from '../assets/images/rental/items/attom-webcam.jpg';
import imgXbox360KinectMotionSensorCamera1414 from '../assets/images/rental/items/xbox-360-kinect-motion-sensor-camera-1414.jpg';
import imgKinectForXboxOne1520 from '../assets/images/rental/items/kinect-for-xbox-one-1520.jpg';
import imgHdmiCable1MTo30M from '../assets/images/rental/items/hdmi-cable-1m-to-30m.jpg';
import imgEthernetCable from '../assets/images/rental/items/ethernet-cable.jpg';
import imgHdmiToMiniDpCable from '../assets/images/rental/items/hdmi-to-mini-dp-cable.jpg';
import imgUsbExtender from '../assets/images/rental/items/usb-extender.jpg';
import imgVgaToMiniDpCable from '../assets/images/rental/items/vga-to-mini-dp-cable.jpg';
import imgUsbExtenderViaLan from '../assets/images/rental/items/usb-extender-via-lan.jpg';
import imgPowerCable from '../assets/images/rental/items/power-cable.jpg';
import imgHdmiExtenderViaLan from '../assets/images/rental/items/hdmi-extender-via-lan.jpg';
import img60MKvmHdmiExtender from '../assets/images/rental/items/60m-kvm-hdmi-extender.jpg';
import img60MHdmiExtender from '../assets/images/rental/items/60m-hdmi-extender.jpg';
import img200MDynamicHdmiExtender from '../assets/images/rental/items/200m-dynamic-hdmi-extender.jpg';
import imgHdmiToDpAdapter from '../assets/images/rental/items/hdmi-to-dp-adapter.jpg';
import imgHdmiRightAngleAdapter from '../assets/images/rental/items/hdmi-right-angle-adapter.jpg';
import imgVgaToMiniDpAdapter from '../assets/images/rental/items/vga-to-mini-dp-adapter.jpg';
import imgLanToUsbCAdapter from '../assets/images/rental/items/lan-to-usb-c-adapter.jpg';
import imgFlipperZero from '../assets/images/rental/items/flipper-zero.jpg';
import imgLte4G5GPortableWifiRouter from '../assets/images/rental/items/lte-4g-5g-portable-wifi-router.jpg';
import imgLaserMeterPrescott from '../assets/images/rental/items/laser-meter-prescott.jpg';
import imgR400LaserRemoteLogitech from '../assets/images/rental/items/r400-laser-remote-logitech.jpg';
import imgWeierweiVhfUhfTransceiverVev3288S from '../assets/images/rental/items/weierwei-vhf-uhf-transceiver-vev-3288s.jpg';
import imgHdmiCableTester from '../assets/images/rental/items/hdmi-cable-tester.jpg';
import imgLanCableTester from '../assets/images/rental/items/lan-cable-tester.jpg';
import img3DPrinting from '../assets/images/rental/items/3d-printing.jpg';
import imgLaserCutting from '../assets/images/rental/items/laser-cutting.jpg';
import imgCnc from '../assets/images/rental/items/cnc.jpg';
import imgPlasmaCutting from '../assets/images/rental/items/plasma-cutting.jpg';
import imgElectroplating from '../assets/images/rental/items/electroplating.jpg';
import imgFoamSculpting from '../assets/images/rental/items/foam-sculpting.jpg';
import imgPcbDesignAndFabrication from '../assets/images/rental/items/pcb-design-and-fabrication.jpg';
import imgRoboticsSoftwareHardware from '../assets/images/rental/items/robotics-software-hardware.jpg';
import imgMetallicSigns from '../assets/images/rental/items/metallic-signs.jpg';
import imgNeonSigns from '../assets/images/rental/items/neon-signs.jpg';
import imgLightBoxSigns from '../assets/images/rental/items/light-box-signs.jpg';
import imgCustomSigns from '../assets/images/rental/items/custom-signs.jpg';
import imgPrintingServices from '../assets/images/rental/items/printing-services.jpg';
import imgAvolites from '../assets/images/rental/items/avolites.jpg';
import imgMadmapper from '../assets/images/rental/items/madmapper.jpg';
import imgSunlite from '../assets/images/rental/items/sunlite.jpg';
import imgResolumeArena from '../assets/images/rental/items/resolume-arena.jpg';
import imgTouchdesigner from '../assets/images/rental/items/touchdesigner.jpg';
import imgBambooArchesLightEntrance from '../assets/images/rental/items/bamboo-arches-light-entrance.jpg';
import imgLifeSizedClawMachine from '../assets/images/rental/items/life-sized-claw-machine.jpg';
import imgVortexTunnel from '../assets/images/rental/items/vortex-tunnel.jpg';
import imgLiveDrawingAquarium from '../assets/images/rental/items/live-drawing-aquarium.jpg';
import imgVrDivingExperience from '../assets/images/rental/items/vr-diving-experience.jpg';
import imgLivePortalBooth from '../assets/images/rental/items/live-portal-booth.jpg';

export interface RentalItem {
  name: string;
  image: ImageMetadata;
}

export interface RentalCategory {
  name: string;
  items: RentalItem[];
}

export const RENTAL: RentalCategory[] = [
  {
    name: "LCD Projectors",
    items: [
      { name: "DHN DU10K", image: imgDhnDu10K },
      { name: "OPTOMA S336", image: imgOptomaS336 },
      { name: "VIEWSONIC PS502W", image: imgViewsonicPs502W },
      { name: "LG PG60G", image: imgLgPg60G },
    ],
  },
  {
    name: "Laser Projectors",
    items: [
      { name: "LASER CUBE LC-2000", image: imgLaserCubeLc2000 },
    ],
  },
  {
    name: "VR Headset",
    items: [
      { name: "OCULUS GO", image: imgOculusGo },
    ],
  },
  {
    name: "Screens & Monitors",
    items: [
      { name: "40\u201d SCREEN", image: img40Screen },
      { name: "65\u201d SCREEN", image: img65Screen },
      { name: "85\u201d SCREEN", image: img85Screen },
      { name: "PANASONIC XX", image: imgPanasonicXx },
    ],
  },
  {
    name: "Touch Screens",
    items: [
      { name: "32\u201d TOUCH SCREEN", image: img32TouchScreen },
      { name: "VIEWSONIC TD2230", image: imgViewsonicTd2230 },
    ],
  },
  {
    name: "LED Panels",
    items: [
      { name: "P3.91", image: imgP391 },
      { name: "P4.81", image: imgP481 },
      { name: "P1.56", image: imgP156 },
      { name: "P10", image: imgP10 },
      { name: "OUTDOOR PANEL", image: imgOutdoorPanel },
    ],
  },
  {
    name: "Computing Power",
    items: [
      { name: "MODIO M19", image: imgModioM19 },
      { name: "HP LAPTOP", image: imgHpLaptop },
      { name: "DESKTOP-JUOLGSF A320M-52H", image: imgDesktopJuolgsfA320M52H },
      { name: "DESKTOP-N3LFFFQ A320M-S2H", image: imgDesktopN3LfffqA320MS2H },
      { name: "DELL THUNDERBOLT DOCK \u2013 WD19TBS", image: imgDellThunderboltDockWd19Tbs },
    ],
  },
  {
    name: "Micro-Controller Boards",
    items: [
      { name: "RASPBERRY PI 3 MODEL B", image: imgRaspberryPi3ModelB },
      { name: "RASPBERRY PI 4 MODEL B", image: imgRaspberryPi4ModelB },
      { name: "RASPBERRY PI 400", image: imgRaspberryPi400 },
      { name: "3.5\u201d TFT DISPLAY TOUCH SCREEN FOR RASPBERRY PI", image: img35TftDisplayTouchScreenForRaspberryPi },
      { name: "ARDUINO UNO", image: imgArduinoUno },
      { name: "ARDUINO MEGA 2560 REV3", image: imgArduinoMega2560Rev3 },
      { name: "LOLIN NODEMCU V3", image: imgLolinNodemcuV3 },
    ],
  },
  {
    name: "Controllers & Keyboards",
    items: [
      { name: "AKAI APC40 MKII", image: imgAkaiApc40Mkii },
    ],
  },
  {
    name: "LiDAR Sensors",
    items: [
      { name: "YDLIDAR X4", image: imgYdlidarX4 },
      { name: "YDLIDAR X4PRO", image: imgYdlidarX4Pro },
      { name: "SLAMTEC A1", image: imgSlamtecA1 },
    ],
  },
  {
    name: "Webcams",
    items: [
      { name: "LOGITECH BRIO", image: imgLogitechBrio },
      { name: "LOGITECH C615 WEBCAM", image: imgLogitechC615Webcam },
      { name: "EZCOOL CWC427", image: imgEzcoolCwc427 },
      { name: "ATTOM WEBCAM", image: imgAttomWebcam },
      { name: "XBOX 360 KINECT MOTION SENSOR CAMERA 1414", image: imgXbox360KinectMotionSensorCamera1414 },
      { name: "KINECT FOR XBOX ONE 1520", image: imgKinectForXboxOne1520 },
    ],
  },
  {
    name: "Cables, Extenders, & Adapters",
    items: [
      { name: "HDMI CABLE 1M TO 30M", image: imgHdmiCable1MTo30M },
      { name: "ETHERNET CABLE", image: imgEthernetCable },
      { name: "HDMI TO MINI DP CABLE", image: imgHdmiToMiniDpCable },
      { name: "USB EXTENDER", image: imgUsbExtender },
      { name: "VGA TO MINI DP CABLE", image: imgVgaToMiniDpCable },
      { name: "USB EXTENDER VIA LAN", image: imgUsbExtenderViaLan },
      { name: "POWER CABLE", image: imgPowerCable },
      { name: "HDMI EXTENDER VIA LAN", image: imgHdmiExtenderViaLan },
      { name: "60M KVM HDMI EXTENDER", image: img60MKvmHdmiExtender },
      { name: "60M HDMI EXTENDER", image: img60MHdmiExtender },
      { name: "200M DYNAMIC HDMI EXTENDER", image: img200MDynamicHdmiExtender },
      { name: "HDMI TO DP ADAPTER", image: imgHdmiToDpAdapter },
      { name: "HDMI RIGHT ANGLE ADAPTER", image: imgHdmiRightAngleAdapter },
      { name: "VGA TO MINI DP ADAPTER", image: imgVgaToMiniDpAdapter },
      { name: "LAN TO USB C ADAPTER", image: imgLanToUsbCAdapter },
    ],
  },
  {
    name: "Electronic Gadgets",
    items: [
      { name: "FLIPPER ZERO", image: imgFlipperZero },
      { name: "LTE 4G 5G PORTABLE WIFI ROUTER", image: imgLte4G5GPortableWifiRouter },
      { name: "LASER METER PRESCOTT", image: imgLaserMeterPrescott },
      { name: "R400 LASER REMOTE LOGITECH", image: imgR400LaserRemoteLogitech },
      { name: "WEIERWEI VHF/UHF TRANSCEIVER VEV-3288S", image: imgWeierweiVhfUhfTransceiverVev3288S },
      { name: "HDMI CABLE TESTER", image: imgHdmiCableTester },
      { name: "LAN CABLE TESTER", image: imgLanCableTester },
    ],
  },
  {
    name: "Fabrication Costs",
    items: [
      { name: "3D PRINTING", image: img3DPrinting },
      { name: "LASER CUTTING", image: imgLaserCutting },
      { name: "CNC", image: imgCnc },
      { name: "PLASMA CUTTING", image: imgPlasmaCutting },
      { name: "ELECTROPLATING", image: imgElectroplating },
      { name: "FOAM SCULPTING", image: imgFoamSculpting },
      { name: "PCB DESIGN AND FABRICATION", image: imgPcbDesignAndFabrication },
      { name: "ROBOTICS: SOFTWARE & HARDWARE", image: imgRoboticsSoftwareHardware },
      { name: "METALLIC SIGNS", image: imgMetallicSigns },
      { name: "NEON SIGNS", image: imgNeonSigns },
      { name: "LIGHT BOX SIGNS", image: imgLightBoxSigns },
      { name: "CUSTOM SIGNS", image: imgCustomSigns },
      { name: "PRINTING SERVICES", image: imgPrintingServices },
    ],
  },
  {
    name: "Software Rental & Operation",
    items: [
      { name: "AVOLITES", image: imgAvolites },
      { name: "MADMAPPER", image: imgMadmapper },
      { name: "SUNLITE", image: imgSunlite },
      { name: "RESOLUME ARENA", image: imgResolumeArena },
      { name: "TOUCHDESIGNER", image: imgTouchdesigner },
    ],
  },
  {
    name: "Ready-Made Installations",
    items: [
      { name: "BAMBOO ARCHES LIGHT ENTRANCE", image: imgBambooArchesLightEntrance },
      { name: "LIFE SIZED CLAW MACHINE", image: imgLifeSizedClawMachine },
      { name: "VORTEX TUNNEL", image: imgVortexTunnel },
      { name: "LIVE DRAWING AQUARIUM", image: imgLiveDrawingAquarium },
      { name: "VR DIVING EXPERIENCE", image: imgVrDivingExperience },
      { name: "LIVE PORTAL BOOTH", image: imgLivePortalBooth },
    ],
  },
];
