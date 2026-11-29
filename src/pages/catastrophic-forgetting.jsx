import ProjectsDetailsCard from "../ProjectDetailCard"

function CatastrophicForgetting(){
    return(
        <ProjectsDetailsCard 
        title="Catastrophic Forgetting in RNN" 
        link="https://drive.google.com/file/d/1_JWVMwGDUJEacXQ4P9vJ-EHoDVc8UhUf/preview"
        summary = "RNNs trained on sequential tasks often develop low-dimensional dynamical structures that organize network activity. However, these dynamical representations can change when applying perturbations to trained input weights. In this project, we observed that full-rank RNNs' original attractor fixed points were eliminated within the first training epoch. Howeverm further analysis suggests that the network subsequently recovers task performance by transitioning to slow-manifold dynamics, demonstraing functional recovery can arise from distinct dynamical mechanisms."
        background=""
        challenge=""
        solution=""
        results=""
         />
    )
}
export default CatastrophicForgetting