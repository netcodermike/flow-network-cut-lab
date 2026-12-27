# Flow Network Cut Lab

Adjust link capacities in a small flow network and see the bottleneck cut that limits throughput.

![Running demo](docs/demo.webp)

[Open the browser app](https://surfingcoder.com/apps/flow-network-cut-lab/)

## Run locally

Run the following command in this repository and open [localhost:8000](http://localhost:8000).

    python -m http.server 8000

Capacities are integer units per interval. The solver uses breadth-first augmenting paths in the residual network. Expand **Show augmenting paths** to follow each route, its available capacity, and the running maximum flow. At termination, reachable vertices form the source side of a minimum cut. A shown cut is one optimal cut and other equally small cuts can exist.

## Verify

Run the following command with Node.js 22 or newer.

    node --test

## Capacity studies (browser)

Raise a single edge capacity. Did it increase throughput or just move the bottleneck?

Choose **Capture A** below the workspace, adjust the controls, then choose **Capture B**. The two snapshots stay fixed while you experiment. Replace B to try another variation. A new A starts a fresh pair. Clear pair discards both without changing the current view. Captures are local to this page and disappear on reload.

![Two captured browser results](docs/comparison.webp)
