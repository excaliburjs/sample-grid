import * as ex from 'excalibur';
import { Level } from './level';
import { loader } from './resources';

const engine = new ex.Engine({
    width: 600,
    height: 400,
    displayMode: ex.DisplayMode.FitScreenAndFill,
    pixelArt: true,
    pixelRatio: 2
});

const level = new Level();
engine.addScene("main", level);
engine.goToScene("main");

engine.start(loader);