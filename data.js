var APP_DATA = {
  "scenes": [
    {
      "id": "0-entre",
      "name": "Entrée",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 512,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 2.7264745706315026,
          "pitch": 0.08787568384514088,
          "rotation": 0,
          "target": "1-salon"
        },
        {
          "yaw": -2.34776109979493,
          "pitch": 0.13730273163374562,
          "rotation": 0,
          "target": "2-cuisine"
        },
        {
          "yaw": -0.0732513272105173,
          "pitch": 0.34460590487521436,
          "rotation": 0,
          "target": "4-hall"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-salon",
      "name": "SALON",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 512,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.936932188921885,
          "pitch": -0.018130093858296448,
          "rotation": 0,
          "target": "0-entre"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-cuisine",
      "name": "CUISINE",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 512,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -2.0792862324723522,
          "pitch": 0.0719983293093005,
          "rotation": 0,
          "target": "3-terrasse-1"
        },
        {
          "yaw": 1.7003747461455214,
          "pitch": 0.049923015194716314,
          "rotation": 0,
          "target": "0-entre"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-terrasse-1",
      "name": "Terrasse 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 512,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.1977042011627717,
          "pitch": 0.056774452957396804,
          "rotation": 0,
          "target": "2-cuisine"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-hall",
      "name": "HALL",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 512,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -3.1322969347360115,
          "pitch": 0.324062788840596,
          "rotation": 0,
          "target": "0-entre"
        },
        {
          "yaw": -0.9503310355598984,
          "pitch": 0.18768247584971576,
          "rotation": 0,
          "target": "5-chambre-1"
        },
        {
          "yaw": -0.364769260521161,
          "pitch": 0.03615701960233508,
          "rotation": 0,
          "target": "6-chambre-2"
        },
        {
          "yaw": 0,
          "pitch": 0,
          "rotation": 0,
          "target": "8-chambre-3"
        },
        {
          "yaw": 0.516656142577947,
          "pitch": 0.03229236556961368,
          "rotation": 0,
          "target": "9-sdb"
        },
        {
          "yaw": 2.694697455012098,
          "pitch": 0.10363561395093157,
          "rotation": 0,
          "target": "10-wc"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-chambre-1",
      "name": "Chambre 1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 512,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.7707077971633804,
          "pitch": 0.05280363579202074,
          "rotation": 0,
          "target": "4-hall"
        },
        {
          "yaw": 2.9590632713051175,
          "pitch": 0.1026747447030445,
          "rotation": 0,
          "target": "7-terrasse-2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "6-chambre-2",
      "name": "Chambre 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 512,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.6971962737205448,
          "pitch": 0.05474805041887265,
          "rotation": 0,
          "target": "4-hall"
        },
        {
          "yaw": 3.106249510430988,
          "pitch": 0.042555804624171856,
          "rotation": 0,
          "target": "7-terrasse-2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "7-terrasse-2",
      "name": "Terrasse 2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 512,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.2210355067858885,
          "pitch": -0.16240267777575035,
          "rotation": 0,
          "target": "5-chambre-1"
        },
        {
          "yaw": -0.7781771244258824,
          "pitch": 0.07991358440050078,
          "rotation": 0,
          "target": "6-chambre-2"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "8-chambre-3",
      "name": "Chambre 3",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 512,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.8636905764374738,
          "pitch": 0.06875509832955373,
          "rotation": 0,
          "target": "4-hall"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "9-sdb",
      "name": "S.D.B",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 512,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -2.5880049968766983,
          "pitch": 0.24621898778412543,
          "rotation": 0,
          "target": "4-hall"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "10-wc",
      "name": "W.C",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 512,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 3.130634772501544,
          "pitch": 0.26043573575679346,
          "rotation": 0,
          "target": "4-hall"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "F4",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
