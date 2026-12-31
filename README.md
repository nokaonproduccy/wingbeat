# Wingbeat

A beginner-friendly four-wing hovering robot calculator. Open **index.html** locally in a browser. No installation, server, external scripts, logins or API keys. Your settings stay in the page. Use **Save results** for a text copy.

## Publish with GitHub Pages

1. Create a GitHub repository. Upload the extracted files so that index.html sits at the top level of the repository. Commit to main.
2. Open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select **main** and **/ (root)** and save. The Pages screen shows the published URL after deployment.

[GitHub Pages instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## First run

Click **Try example**. The sample motor makes 28,800 turns per minute under load and turns 30 times per complete beat. That gives 16 beats per second. The sample uses a 127 g all-up robot, 80° full swing, a wing five times as long as its average width, and three hypothetical lift factors. Only the original aircraft weight and the 655.5 mm overall envelope mentioned in the guide came from the design. No component fit is inferred from that envelope.

- For a new design, solve for both dimensions. Vary proportions and full swing to compare options.
- For existing wings, choose swing or estimated lift. Enter the actual wing length and its flat area divided by length. If you have measured mean lift, use that option with the same wings.
- For a known motor, use actual running RPM and total reduction. If testing a motor without a load, its speed may drop substantially when installed. A KV estimate needs the retained speed percentage.
- For optional power calculations use motor shaft watts, running torque in N·m, or electrical inputs with efficiencies. A lower motor speed can change the available torque. Update both. Recheck weight after resizing wings.

## Limits

The model assumes identical wings, sinusoidal flapping, one turn of the final crank per wingbeat and a constant effective vertical force coefficient. The selectable examples illustrate sensitivity. They have no statistical confidence level. The measured-lift calibration also assumes that motion changes leave this coefficient unchanged.

Full swing describes the arc between stroke endpoints. Pitch and angle of attack depend on the hinge, wing deformation and airflow. Neither can be found from RPM alone. A calculated dimension does not prove the motor will sustain that speed. Validate clearance, force, current, control authority and structural limits on a guarded test stand before flight.

The page includes derivations and background links. For a developer check, run `node test.cjs` from this directory with a recent Node.js version. No dependencies are required.
