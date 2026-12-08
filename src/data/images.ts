/**
 * Project images, one entry per project id (see projects.ts).
 * To use a photo or screenshot instead of a diagram, drop the file in public/assets/projects/
 * and point `src` to it, e.g. src: '/assets/projects/jetrover.jpg'.
 */
export interface ProjectImage {
  src: string
  alt: string
  fit?: 'cover' | 'contain'   // default: cover
  position?: string           // CSS object-position, e.g. 'center 30%'
}

export const images: Record<string, ProjectImage> = {
  'sovereign-mind': { src: '/assets/projects/sovereign-mind.svg', alt: 'Diagram of a multi-agent RAG pipeline: documents, extraction, vector store, retriever, agents, causal graph and LLM summary' },
  'clinical-workflow': { src: '/assets/projects/clinical-workflow.svg', alt: 'Diagram of a supervised multi-agent graph with a human validation step, served through MCP, FastAPI, Streamlit and Docker' },
  'fl-ids': { src: '/assets/projects/fl-ids.svg', alt: 'Diagram of federated intrusion detection: IoT clients, fuzzy trust management and an aggregation server' },
  'master-slave-arm': { src: '/assets/projects/master-slave-arm.svg', alt: 'Diagram of hand tracking controlling a robotic arm through MediaPipe, a wireless link and an ESP32' },
  'multi-robot-nav': { src: '/assets/projects/multi-robot-nav.svg', alt: 'Diagram of three TurtleBot3 Burger robots navigating a Gazebo world with independent ROS 2 topics' },
  'jetrover': { src: '/assets/projects/jetrover.svg', alt: 'Architecture diagram of a mobile manipulator: 6-DOF arm, camera and LiDAR connected through ROS 2 to an NVIDIA Jetson Orin Nano' },
  'ml-cv': { src: '/assets/projects/ml-cv.svg', alt: 'Diagram of a YOLO object detection pipeline with bounding boxes on a sample scene' },
}
