import * as THREE from 'three';
/**
 *  This class contains the contents of out application
 */
class MyRoute  {

    /**
       constructs the object
       @param {MyApp} app The application object
    */ 
    constructor(app) {
        this.app = app
    }

    /**
     * initializes the contents
     */
    init() {

        /*let route_points0 = [
            [-0.5, 0.1, 1.5],
            [-2, 0.1, -0.2],
            [-6, 0.1, -0.2],
            [-10, 0.1, 0.5],
            [-12, 0.1, 2],
            [-11.5, 0.1, 4],
            [-9.5, 0.1, 7],
            [-8, 0.1, 8.5],
            [-8, 0.1, 11],
            [-10.5, 0.1, 12],
            [-13.5, 0.1, 15],
            [-13, 0.1, 19],
            [-9 ,0.1, 22.5],
            [-3, 0.1, 22],
            [1, 0.1, 19.5],
            [0.5, 0.1, 7]
        ]   */     

    }

    generateRoutePoints(track){
        let catmull = new THREE.CatmullRomCurve3(track.path);

        let routePoints = [];
        const numberOfPoints = 50;
        for (let i = 0; i < numberOfPoints; i++) {
            const t = i / (numberOfPoints - 1);
            let point = catmull.getPoint(t);
            point.x = -point.x;
            point.y = point.y + 0.4;
            routePoints.push(point);
        }

        return routePoints;
    }

}
export {MyRoute};