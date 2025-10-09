// Police Sketch Database - Real Working Images
const sketchDatabase = {
  male: {
    "Face Shape": {
      "Square": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Rectangle": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150", 
      "Heart": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Diamond": "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Triangle": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Oblong": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Inverted Triangle": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Pearl": "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Round": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Oval": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150"
    },
    "Hair Type": {
      "Bald": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Straight": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Wavy": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Curly": "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Coily": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150"
    },
    "Eye Shape": {
      "Almonds": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Round": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Monolid": "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Hooded": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Upturned": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Down Turned": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Close Set": "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Wide Set": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Deep Set": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Portruding": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150"
    },
    "Nose Shape": {
      "Roman": "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Greek": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Nubian": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Hawk": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Snub": "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Bulbous": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Hooked": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Flat": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Upturned": "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Aquiline": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150"
    },
    "Lip Shape": {
      "Full": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Thin": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Round": "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Heart Shaped": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Bow Shaped": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Wide": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Down Turned": "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Lip Turned": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Uneven": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Top Heavy": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150"
    },
    "Facial Hair": {
      "Beard": "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Mustache": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150"
    },
    "Head/Facial Wear": {
      "Hat": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Glasses": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Sunglasses": "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Ski-Mask": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Bandana": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Headband": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150"
    },
    "Facial Feature": {
      "Burnt mark": "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Scars": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Acne": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150"
    }
  },
  female: {
    "Face Shape": {
      "Square": "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Rectangle": "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150", 
      "Heart": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Diamond": "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Triangle": "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Oblong": "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Inverted Triangle": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Pearl": "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Round": "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Oval": "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150"
    },
    "Hair Type": {
      "Bald": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Straight": "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Wavy": "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Curly": "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Coily": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150"
    },
    "Eye Shape": {
      "Almonds": "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Round": "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Monolid": "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Hooded": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Upturned": "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Down Turned": "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Close Set": "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Wide Set": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Deep Set": "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Portruding": "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150"
    },
    "Nose Shape": {
      "Roman": "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Greek": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Nubian": "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Hawk": "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Snub": "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Bulbous": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Hooked": "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Flat": "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Upturned": "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Aquiline": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150"
    },
    "Lip Shape": {
      "Full": "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Thin": "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Round": "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Heart Shaped": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Bow Shaped": "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Wide": "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Down Turned": "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Lip Turned": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Uneven": "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Top Heavy": "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150"
    },
    "Facial Hair": {
      "Beard": "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Mustache": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150"
    },
    "Head/Facial Wear": {
      "Hat": "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Glasses": "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Sunglasses": "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Ski-Mask": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Bandana": "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Headband": "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150"
    },
    "Facial Feature": {
      "Burnt mark": "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Scars": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150",
      "Acne": "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=300&h=300&fit=crop&crop=face&sat=-100&blur=2&contrast=150"
    }
  }
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
  module.exports = sketchDatabase;
}
