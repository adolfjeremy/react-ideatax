import AdvisoryItem from "../../Home/parts/AdvisoryItem";

function AdvisoryLists({ advisories, locale, theme }) {
    return (
        <>
            {advisories.data.map((item) => (
                <div className="col-12 col-md-4 mt-4" key={item.id}>
                    <AdvisoryItem
                        advisory={item}
                        image={item?.team?.profile_picture}
                        position={
                            locale === "en" 
                                ? item?.team?.position?.name_eng 
                                : item?.team?.position?.name
                        }
                        name={item?.team?.name}
                        highlight={item.highlight}
                        title={item.title}
                    />
                </div>
            ))}
        </>
    );
}

export default AdvisoryLists;
