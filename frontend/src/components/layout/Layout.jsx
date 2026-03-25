export default function Layout({ children }) {
    // We remove the global layout wrapper and sidebar.
    // Each page will construct its own exact structure based on Stitch's generated HTML
    // to maintain 100% design fidelity.
    return <>{children}</>;
}
